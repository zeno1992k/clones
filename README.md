# clones

클론 코딩 프로젝트를 모아 관리하는 포트폴리오 저장소입니다.

## 커밋 규칙

[Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) 형식인 `type(scope): description`을 사용합니다. `scope`는 선택 사항이며, 특정 프로젝트에만 해당하는 변경에는 프로젝트 폴더명을 사용합니다.

| 타입 | 영어 원어와 뜻 | 사용 시점 |
| --- | --- | --- |
| `feat` | feature (기능) | 검색 필터처럼 새 기능을 추가할 때 |
| `fix` | fix (수정) | 검색 결과가 누락되는 문제처럼 버그를 수정할 때 |
| `docs` | documentation (문서) | README나 사용 가이드를 수정할 때 |
| `refactor` | refactor (코드 구조 개선) | 기능 동작을 유지하면서 중복 코드를 정리하거나 구조를 개선할 때 |
| `test` | test (테스트) | 테스트 코드를 추가하거나 수정할 때 |
| `chore` | chore (잡무, 일상적인 관리 작업) | `.gitignore` 정리처럼 저장소를 유지보수할 때 |
| `style` | style (코드 작성 형식) | 들여쓰기나 줄바꿈처럼 코드 포맷만 바꿀 때 |
| `perf` | performance (성능) | 불필요한 렌더링을 줄이는 등 성능을 개선할 때 |
| `build` | build (빌드) | 빌드 도구나 프로젝트 의존성을 변경할 때 |
| `ci` | continuous integration (지속적 통합) | GitHub Actions에서 자동 빌드·테스트 워크플로를 설정할 때 |
| `revert` | revert (되돌리기) | 이전 커밋의 변경을 되돌릴 때 |

`description`에는 변경 내용을 짧게 적습니다. 한 커밋에는 한 가지 목적을 담습니다.

- 기능 추가 `feat(national-library-of-korea): add search filters`
- 화면 버그 수정 `fix(national-library-of-korea): fix mobile header overflow`
- 저장소 공통 문서 변경 `docs: expand commit guidelines`

하위 호환성을 깨는 변경은 `feat(national-library-of-korea)!: change search response format`처럼 `!`를 붙이거나, 커밋 본문 뒤 `BREAKING CHANGE:` 푸터에 영향을 적습니다.
