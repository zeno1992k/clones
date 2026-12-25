import { menuData } from "/data/menu.js";

// 사용자 정의 내비게이션 컴포넌트
export class AppNavigation extends HTMLElement {
  // DOM에 연결될 때 자동 실행
  connectedCallback() {
    this.init();
    this.bindEvents();
  }

  // 초기 설정
  init() {
    this.gnb = this.querySelector(".gnb-menu");
    if (this.gnb) this.renderMenu();
  }

  // 이벤트 등록
  bindEvents() {
    const { gnb, closeIfOutside, handleKeydown } = this;

    if (!gnb) return;

    document.addEventListener("click", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    document.addEventListener("keydown", handleKeydown);
  }

  // 문서에 등록한 이벤트 해제
  disconnectedCallback() {
    const { closeIfOutside, handleKeydown } = this;

    document.removeEventListener("click", closeIfOutside);
    document.removeEventListener("focusin", closeIfOutside);
    document.removeEventListener("keydown", handleKeydown);
  }

  getOpenMenu() {
    return this.gnb.querySelector('details[name="main-menu"][open]');
  }

  // 메뉴 외부 클릭 및 포커스 이동
  closeIfOutside = (event) => {
    if (this.gnb.contains(event.target)) return;

    const menu = this.getOpenMenu();
    if (menu) menu.open = false;
  };

  // ESC 키로 메뉴 닫기 및 포커스 복귀
  handleKeydown = (event) => {
    if (event.key !== "Escape") return;

    const menu = this.getOpenMenu();
    if (!menu) return;

    menu.open = false;
    menu.querySelector("summary").focus();
  };

  // [1] 주메뉴 생성
  renderMenu() {
    const { gnb } = this;

    gnb.replaceChildren();
    const template = this.querySelector("#main-menu-template");

    menuData.forEach((menu) => {
      const clone = template.content.cloneNode(true);
      const summary = clone.querySelector(".gnb-main-trigger");
      const submenu = clone.querySelector(".header-submenu");

      summary.textContent = menu.title;

      menu.children.forEach((item) => {
        if (item.children) {
          submenu.append(this.createSubMenu(item, menu.id));
        } else {
          submenu.append(this.createLink(item));
        }
      });

      gnb.append(clone);
    });
  }

  // [2] 하위 메뉴 생성
  createSubMenu(item, menuId) {
    const template = this.querySelector("#sub-menu-template");
    const clone = template.content.cloneNode(true);

    const details = clone.querySelector("details");
    const summary = clone.querySelector(".gnb-sub-trigger");
    const list = clone.querySelector(".header-depth3");

    details.name = `${menuId}-submenu`;
    summary.textContent = item.title;

    item.children.forEach((child) => {
      list.append(this.createLink(child));
    });

    return clone;
  }

  // [3] 일반 링크 생성
  createLink(item) {
    const template = this.querySelector("#menu-link-template");
    const clone = template.content.cloneNode(true);
    const link = clone.querySelector("a");

    link.textContent = item.title;
    link.href = item.href;

    return clone;
  }
}
