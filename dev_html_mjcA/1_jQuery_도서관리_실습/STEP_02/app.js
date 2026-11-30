// 2단계: 정적 UI만 설계합니다. 등록·검색 기능은 다음 단계에서 구현합니다.
$(function () {
  $('#message').text('화면 설계 완료! 3단계에서 목록 출력 기능을 구현합니다.');
  $('#bookForm').on('submit', function (event) {
    event.preventDefault();
    $('#message').text('도서 등록 기능은 4단계에서 구현합니다.');
  });
});
