# Notion 학습 프로젝트

## 첫 실행

Docker Desktop을 켠 뒤 CMD에서 아래 명령을 실행합니다.

```cmd
cd /d D:\dev\02-clones
docker compose up -d notion-vanilla notion-react notion-vue notion-next notion-backend
```

브라우저에서 [Vanilla 화면](http://127.0.0.1:6100/)과 [백엔드 주소](http://127.0.0.1:6104/)를 확인합니다. Vanilla와 백엔드만 실행하려면 `docker compose up -d notion-vanilla notion-backend`를 사용합니다.

## 프론트엔드

| 서비스 | 기술 | 포트 |
| --- | --- | --- |
| `notion-vanilla` | HTML, CSS, JavaScript, Nginx | 8100 |
| `notion-react` | React, TypeScript, Vite, Tailwind CSS | 8101 |
| `notion-vue` | Vue, TypeScript, Vite, Tailwind CSS | 8102 |
| `notion-next` | Next.js, TypeScript, Tailwind CSS | 8103 |

## 백엔드

Node.js, Express, TypeScript, PostgreSQL
