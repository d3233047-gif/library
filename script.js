const form = document.getElementById('bookForm');
const titleInput = document.getElementById('title');
const yearInput = document.getElementById('year');
const list = document.getElementById('bookList');
const total = document.getElementById('total');
const pagination = document.getElementById('pagination');

let books = [];
let editIndex = null;

const PER_PAGE = 3;
let currentPage = 1;

// ИСПРАВЛЕНО: Добавлен event (e) и preventDefault, чтобы страница не перезагружалась
form.addEventListener('submit', function (e) {
    e.preventDefault();

    // МИНИМАЛЬНАЯ ВАЛИДАЦИЯ
    if (!titleInput.value.trim() || !yearInput.value) {
        alert("Заполните все поля");
        return;
    }

    const book = {
        title: titleInput.value,
        year: yearInput.value
    };

    // ИСПРАВЛЕНО: Проверка на null, так как 0 — это тоже валидный индекс
    if (editIndex !== null) {
        books[editIndex] = book;
        editIndex = null;
    } else {
        books.push(book);
    }

    form.reset(); // Очистка формы
    render();
});

function render() {
    list.innerHTML = '';
    total.innerText = books.length;

    // ИСПРАВЛЕНО: Правильный расчет начала страницы (для 1-й страницы это 0)
    const start = (currentPage - 1) * PER_PAGE;
    const end = start + PER_PAGE;

    const pageBooks = books.slice(start, end);

    // Если после удаления страница стала пустой (и это не первая страница)
    if (pageBooks.length === 0 && currentPage > 1) {
        currentPage--;
        render();
        return;
    }

    pageBooks.forEach((book, index) => {
        // ИСПРАВЛЕНО: Находим реальный индекс книги в общем массиве
        const globalIndex = start + index;

        const li = document.createElement('li');
        li.textContent = `${book.title} (${book.year})`;

        const editBtn = document.createElement('button');
        editBtn.innerText = 'Редактировать';
        editBtn.onclick = function () {
            titleInput.value = book.title;
            yearInput.value = book.year;
            editIndex = globalIndex; // Теперь редактируется нужная книга
        };

        const delBtn = document.createElement('button');
        delBtn.innerText = 'Удалить';
        delBtn.onclick = function () {
            books.splice(globalIndex, 1); // Теперь удаляется нужная книга
            render();
        };

        li.appendChild(editBtn);
        li.appendChild(delBtn);
        list.appendChild(li);
    });

    renderPagination();
}

function renderPagination() {
    pagination.innerHTML = '';

    // ИСПРАВЛЕНО: Округление вверх, чтобы показать последнюю неполную страницу
    const pagesCount = Math.ceil(books.length / PER_PAGE);

    for (let i = 1; i <= pagesCount; i++) {
        const btn = document.createElement('button');
        btn.innerText = i;
        
        // Визуально выделяем активную страницу
        if (i === currentPage) btn.style.fontWeight = 'bold';

        btn.onclick = function () {
            currentPage = i;
            render();
        };

        pagination.appendChild(btn);
    }
}