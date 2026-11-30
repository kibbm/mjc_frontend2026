jQuery 도서관리 앱 · 8단계 누적 코딩 실습
=======================================

1회차 (90분): STEP_01~STEP_04
2회차 (90분): STEP_05~STEP_08

실행 방법
1. 원하는 STEP_XX 폴더를 VS Code로 엽니다.
2. Live Server 확장 기능에서 index.html을 실행합니다.
3. app.js를 수정하며 실습합니다.
4. 단계별로 폴더를 바꾸며 이전 기능이 유지되는지 검증합니다.
5. 단일 HTML 실행 파일은 가장 위 폴더에도 있습니다.

기본 파일 구성
- index.html : HTML 화면 설계
- style.css  : CSS 레이아웃 디자인
- app.js     : jQuery 기능 구현
- vendor/jquery-3.7.1.min.js : 오프라인 대체용 jQuery

라이브러리 정책
- 인터넷 연결 시 jQuery 4.0.0 (공식 CDN)을 시도합니다.
- 실패하면 폴더에 포함된 jQuery 3.7.1을 자동으로 읽습니다.
- jQuery 라이브러리는 MIT License에 따릅니다.

주의
- STEP_03~07에서 새로고침 시 샘플 데이터로 초기화됩니다.
- STEP_08은 브라우저 localStorage에 저장·복원합니다.
- 개인 브라우저 연습용 예제입니다. 로그인/DB 서버 기능은 없습니다.
- 8단계 실습을 반복하여 초기화하려면 브라우저 개발자 도구 → Application → Local Storage에서 book-manager-course-v1 키를 삭제하세요.

강의교안과 인포그래픽 파일을 함께 포함합니다.
