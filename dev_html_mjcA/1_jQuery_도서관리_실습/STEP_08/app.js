/* 실습 8단계: 단계별로 기능을 확장하는 jQuery 도서관리 앱 */
$(function () {
  const STORAGE_KEY = 'book-manager-course-v1';
  // 저장된 데이터가 있으면 복원하고, 없으면 예제 도서로 시작합니다.
  const sampleBooks = [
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
];
  function loadBooks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === null) return sampleBooks;
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new Error('도서 배열 형식이 아닙니다.');
      return parsed.filter(item => item && Number.isInteger(item.id) && typeof item.title === 'string');
    } catch (error) {
      console.error('저장 데이터 복원 실패:', error);
      $('#message').addClass('error').text('저장 데이터를 읽지 못해 예제 도서로 시작합니다.');
      return sampleBooks;
    }
  }
  let books = loadBooks();
  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
      return true;
    } catch (error) {
      console.error('저장 실패:', error);
      showMessage('저장에 실패했습니다. 브라우저 저장 공간을 확인하세요.', true);
      return false;
    }
  }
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
    const status = $('#statusFilter').val();
    return books.filter(book => {
      const searchable = [book.title, book.author, book.isbn || ''].join(' ').toLocaleLowerCase();
      const matchesText = searchable.includes(keyword);
      const matchesStatus = status === 'all' || book.status === status;
      return matchesText && matchesStatus;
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
      const borrowed = book.status === 'borrowed';
      $tr.append($('<td>').append($('<span>').addClass('tag' + (borrowed ? ' borrowed' : '')).text(borrowed ? '대출 중' : '대출 가능')));
      $tr.append($('<td>').text(borrowed ? `${book.borrower} (${book.borrowedAt})` : '—'));
      const $actions = $('<div class="actions">');
      function actionButton(label, action, extraClass = '') {
        return $('<button type="button">').addClass('action ' + extraClass)
          .text(label).attr('data-action', action).attr('data-id', book.id);
      }
      $actions.append(actionButton('수정', 'edit'));
      $actions.append(actionButton('삭제', 'delete', 'danger'));
      $actions.append(borrowed ? actionButton('반납', 'return', 'return') : actionButton('대출', 'borrow'));
      $tr.append($('<td>').append($actions));
      $rows.append($tr);
    });
    $('#totalCount').text(books.length);
    $('#availableCount').text(books.filter(book => book.status !== 'borrowed').length);
    $('#borrowedCount').text(books.filter(book => book.status === 'borrowed').length);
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
    if (editingId !== null) {
      const book = books.find(item => item.id === editingId);
      if (!book) { showMessage('수정할 도서를 찾을 수 없습니다.', true); return; }
      Object.assign(book, { title, author, isbn, publisher });
      showMessage('도서 정보를 수정했습니다.');
    } else {
      books.push({ id: nextId(), title, author, isbn, publisher,
        status: 'available', borrower: '', borrowedAt: '' });
      showMessage('새 도서를 등록했습니다.');
    }
    editingId = null;
    $('#saveButton').text('도서 등록');
    $('#cancelButton').prop('hidden', true).hide();
    this.reset();
    persist();
    renderBooks();
  });
  // 검색창의 값이 바뀔 때마다 전체 목록을 다시 그립니다.
  $('#searchInput').on('input', renderBooks);
  $('#statusFilter').on('change', renderBooks);
  function finishEdit() {
    editingId = null;
    $('#bookForm')[0].reset();
    $('#saveButton').text('도서 등록');
    $('#cancelButton').prop('hidden', true).hide();
  }
  $('#cancelButton').on('click', function () {
    finishEdit();
    showMessage('수정을 취소했습니다.');
  });
  // 동적으로 생성한 버튼에는 이벤트 위임을 사용합니다.
  $('#bookRows').on('click', 'button[data-action]', function () {
    const id = Number($(this).attr('data-id'));
    const action = $(this).attr('data-action');
    const book = books.find(item => item.id === id);
    if (!book) return;
    if (action === 'edit') {
      editingId = id;
      $('#titleInput').val(book.title);
      $('#authorInput').val(book.author);
      $('#isbnInput').val(book.isbn);
      $('#publisherInput').val(book.publisher);
      $('#saveButton').text('변경 저장');
      $('#cancelButton').prop('hidden', false).show();
      $('#titleInput').trigger('focus');
      showMessage('정보를 수정하고 변경 저장을 누르세요.');
      return;
    }
    if (action === 'delete') {
      if (book.status === 'borrowed') {
        showMessage('대출 중인 도서는 반납 후 삭제할 수 있습니다.', true);
        return;
      }
      if (!window.confirm(`“${book.title}” 도서를 삭제할까요?`)) return;
      books = books.filter(item => item.id !== id);
      if (editingId === id) finishEdit();
      persist();
      renderBooks();
      showMessage('도서를 삭제했습니다.');
    }
    if (action === 'borrow') {
      if (book.status === 'borrowed') return;
      const name = window.prompt('대출자 이름을 입력하세요.');
      if (name === null) return;
      const borrower = name.trim();
      if (!borrower) { showMessage('대출자 이름을 입력해야 합니다.', true); return; }
      book.status = 'borrowed';
      book.borrower = borrower;
      book.borrowedAt = new Date().toLocaleDateString('ko-KR');
      persist();
      renderBooks();
      showMessage(`“${book.title}” 도서를 ${borrower} 님에게 대출했습니다.`);
    }
    if (action === 'return') {
      if (book.status !== 'borrowed') return;
      if (!window.confirm(`“${book.title}” 도서를 반납 처리할까요?`)) return;
      book.status = 'available';
      book.borrower = '';
      book.borrowedAt = '';
      persist();
      renderBooks();
      showMessage('반납 처리했습니다.');
    }
  });
  renderBooks(); // 첫 화면 표시
});
