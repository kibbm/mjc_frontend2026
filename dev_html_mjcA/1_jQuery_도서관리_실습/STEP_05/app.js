/* 실습 5단계: 단계별로 기능을 확장하는 jQuery 도서관리 앱 */
$(function () {
  let books = [
  {
    "id": 1,
    "title": "처음 배우는 자바스크립트",
    "author": "김도윤",
    "isbn": "978-89-1001-100-1",
    "publisher": "미래코딩",
    "status": "available",
    "borrower": "",
    "borrowedAt": ""
  },
  {
    "id": 2,
    "title": "웹 개발 입문",
    "author": "이서연",
    "isbn": "978-89-1001-100-2",
    "publisher": "한빛교육",
    "status": "available",
    "borrower": "",
    "borrowedAt": ""
  },
  {
    "id": 3,
    "title": "쉽게 배우는 HTML과 CSS",
    "author": "박준호",
    "isbn": "978-89-1001-100-3",
    "publisher": "정보문화사",
    "status": "available",
    "borrower": "",
    "borrowedAt": ""
  },
  {
    "id": 4,
    "title": "jQuery로 만드는 웹 UI",
    "author": "정민지",
    "isbn": "978-89-1001-100-4",
    "publisher": "테크프레스",
    "status": "available",
    "borrower": "",
    "borrowedAt": ""
  },
  {
    "id": 5,
    "title": "인공지능과 웹 서비스",
    "author": "최하린",
    "isbn": "978-89-1001-100-5",
    "publisher": "미래코딩",
    "status": "available",
    "borrower": "",
    "borrowedAt": ""
  }
]; // 예제 도서 5권, 새로고침하면 초기화됩니다.
  let editingId = null; // 수정 대상이 없으면 null입니다.
  const normalizeISBN = value => String(value || '').replace(/[\s-]/g, '').toLowerCase();
  function showMessage(text, isError = false) {
    $('#message').text(text).toggleClass('error', isError);
  }
  function nextId() {
    return Math.max(0, ...books.map(book => book.id)) + 1;
  }
  function selectedBooks() {
    const keyword = $('#searchInput').val().trim().toLocaleLowerCase();
    return books.filter(book => {
      const searchable = [book.title, book.author, book.isbn || ''].join(' ').toLocaleLowerCase();
      const matchesText = searchable.includes(keyword);
      return matchesText;
    });
  }
  // 목록을 매번 다시 생성하는 방식으로 데이터와 화면을 동기화합니다.
  function renderBooks() {
    const $rows = $('#bookRows').empty();
    const visible = selectedBooks();
    if (visible.length === 0) {
      $rows.append($('<tr>').append($('<td colspan="6" class="empty">').text('검색 결과가 없습니다.')));
    }
    $.each(visible, function (index, book) {
      const $tr = $('<tr>');
      // 사용자 입력은 .text()로 출력하여 HTML 코드가 실행되지 않도록 합니다.
      const $name = $('<td>');
      $name.append($('<div class="book-title">').text(book.title));
      $name.append($('<div class="book-meta">').text(book.publisher || '출판사 미입력'));
      $tr.append($name);
      $tr.append($('<td>').text(book.author));
      $tr.append($('<td>').text(book.isbn || '—'));
      $tr.append($('<td>').append($('<span class="tag">').text('대출 가능')));
      $tr.append($('<td>').text('—'));
      $tr.append($('<td>').text('다음 실습에서 구현'));
      $rows.append($tr);
    });
    $('#totalCount').text(books.length);
    $('#availableCount').text(books.length);
    $('#borrowedCount').text(0);
    $('#displayCount').text(visible.length + '권 표시');
  }
  // submit은 버튼 클릭뿐 아니라 Enter 키 입력도 처리합니다.
  $('#bookForm').on('submit', function (event) {
    event.preventDefault();
    const title = $('#titleInput').val().trim();
    const author = $('#authorInput').val().trim();
    const isbn = $('#isbnInput').val().trim();
    const publisher = $('#publisherInput').val().trim();
    if (!title || !author) {
      showMessage('도서명과 저자를 입력하세요.', true);
      return;
    }
    const duplicate = isbn && books.some(book => normalizeISBN(book.isbn) === normalizeISBN(isbn) && book.id !== editingId);
    if (duplicate) {
      showMessage('이미 등록된 ISBN입니다.', true);
      return;
    }
    books.push({ id: nextId(), title, author, isbn, publisher,
      status: 'available', borrower: '', borrowedAt: '' });
    showMessage('새 도서를 등록했습니다.');
    this.reset();
    renderBooks();
  });
  // 검색창의 값이 바뀔 때마다 전체 목록을 다시 그립니다.
  $('#searchInput').on('input', renderBooks);
  renderBooks(); // 첫 화면 표시
});
