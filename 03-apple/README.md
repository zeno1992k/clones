# Apple 학습 프로젝트

## 첫 실행

Docker Desktop을 실행한 뒤 Windows 명령 프롬프트(cmd)에서 아래 명령을 실행합니다.

```cmd
cd /d D:\dev\02-clones
docker compose up -d apple-vanilla apple-react apple-vue apple-next apple-backend
```

- [Vanilla 4100](http://127.0.0.1:4100/)
- [React 4101](http://127.0.0.1:4101/)
- [Vue 4102](http://127.0.0.1:4102/)
- [Next.js 4103](http://127.0.0.1:4103/)
- [Laravel 백엔드 4104](http://127.0.0.1:4104/)

Laravel 컨테이너는 Composer 의존성을 설치하고, `.env`나 앱 키가 없으면 첫 실행에 준비합니다.

## 기술 스택

- **프론트엔드** · HTML, CSS, Vanilla JavaScript / React + TypeScript + Vite / Vue + TypeScript + Vite / Next.js + TypeScript
- **백엔드** · PHP, Laravel 13, Composer
