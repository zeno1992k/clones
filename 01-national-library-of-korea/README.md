# 국립중앙도서관 학습 프로젝트

Docker Desktop을 켠 뒤 CMD에서 실행합니다.

```cmd
cd /d D:\dev\02-clones\01-national-library-of-korea
docker compose up -d vanilla
```

[국립중앙도서관 Vanilla 화면](http://127.0.0.1:8100/)을 엽니다.
nginx가 SSI로 공통 헤더를 삽입하므로 HTML 파일을 직접 열면 헤더가 표시되지 않습니다.
