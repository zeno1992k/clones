import { mkdirSync, writeFileSync, cpSync, globSync, rmSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { chromium } from "playwright";
import { build } from "esbuild";
import { menuData } from "./data/menu.js";

/* ========================================
   Clean Build
======================================== */

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });

console.log("기존 빌드 결과물 초기화 완료");

/* ========================================
   JS & CSS Bundling
======================================== */

await build({
  entryPoints: ["main.js", "main.css"],
  outdir: "dist",
  bundle: true,
  minify: true,
  // file://에서도 모듈 요청 없이 실행되는 일반 스크립트로 묶기
  format: "iife",
  external: ["/assets/*"],

  // 웹 루트 절대경로 처리
  plugins: [{
    name: "web-root",
    setup(builder) {
      builder.onResolve({filter: /^\/(components|css|js|data)\//}, ({ path }) => ({path: join(process.cwd(), path)}));
    }
  }]
});

console.log("JS 및 CSS 번들링 완료");


/* ========================================
   Static Assets
======================================== */

cpSync("assets", "dist/assets", { recursive: true });

console.log("정적 리소스 복사 완료");


/* ========================================
   HTML Prerendering
======================================== */

const pages = globSync([
  "index.html",
  "pages/**/index.html"
]);

const browser = await chromium.launch();

try {
  for (const file of pages) {
    const page = await browser.newPage();

    const response = await page.goto(`http://vanilla/${file}`, {
      waitUntil: "domcontentloaded"
    });

    // 페이지 응답 확인
    if (!response?.ok()) {
      throw new Error(`${file} 페이지 요청 실패`);
    }

    // 메뉴 렌더링 확인
    if (file === "index.html") {
      const menus = page.locator(".gnb-menu .gnb-main-trigger");

      if (await menus.count() !== menuData.length) {
        throw new Error("주메뉴 개수가 일치하지 않습니다.");
      }
    }

    // 페이지 위치에서 dist 루트까지의 상대경로 (메인 ./, 로그인 ../../)
    const root = relative(dirname(file), ".") || ".";

    await page.evaluate((root) => {
      const script = document.querySelector('script[src="/main.js"]');
      if (script) {
        script.removeAttribute("type");
        script.defer = true;
      }

      // 외부 CDN 주소와 #으로 시작하는 링크는 그대로 둔다.
      function localPath(url) {
        if (!url.startsWith("/") || url.startsWith("//")) return url;
        return root + (url.endsWith("/") ? url + "index.html" : url);
      }

      for (const attr of ["href", "src", "poster"]) {
        for (const element of document.querySelectorAll(`[${attr}^="/"]`)) {
          element.setAttribute(attr, localPath(element.getAttribute(attr)));
        }
      }

      // 반응형 배너의 모바일 이미지 경로도 변환한다.
      for (const element of document.querySelectorAll("[srcset]")) {
        const srcset = element.getAttribute("srcset");
        element.setAttribute("srcset", srcset.replace(/(^|,\s*)(\/[^\s,]+)/g,
          (_, separator, url) => separator + localPath(url)
        ));
      }
    }, root);

    // HTML 저장
    const html = await page.content();
    const destination = `dist/${file}`;

    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, html);

    console.log(`${file} 빌드 완료`);

    await page.close();
  }
} finally {
  await browser.close();
}

console.log("전체 빌드 완료");
