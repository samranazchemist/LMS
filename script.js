let books = [
    {
        title: "Harry Potter",
        author: "J.K. Rowling",
        category: "Novel",
        borrowed: false
    },
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Novel",
        borrowed: false
    },
    {
        title: "Computer Science Basics",
        author: "John Smith",
        category: "Book",
        borrowed: false
    }
];

function displayBooks(data = books) {
    const list = document.getElementById("bookList");
    list.innerHTML = "";

    data.forEach((book, index) => {
        list.innerHTML += `
        <tr>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.category}</td>
            <td class="${book.borrowed ? 'borrowed' : 'available'}">
                ${book.borrowed ? 'Borrowed' : 'Available'}
            </td>
            <td>
                ${
                    !book.borrowed
                    ? `<button class="borrow-btn" onclick="borrowBook(${index})">Borrow</button>`
                    : `<button class="return-btn" onclick="returnBook(${index})">Return</button>`
                }
                <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const category = document.getElementById("category").value;

    if(title === "" || author === "") {
        alert("Please fill all fields.");
        return;
    }

    books.push({
        title,
        author,
        category,
        borrowed: false
    });

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";

    displayBooks();
}

function borrowBook(index) {
    books[index].borrowed = true;
    displayBooks();
}

function returnBook(index) {
    books[index].borrowed = false;
    displayBooks();
}

function deleteBook(index) {
    books.splice(index, 1);
    displayBooks();
}

function searchBooks() {
    const keyword = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filtered = books.filter(book =>
        book.title.toLowerCase().includes(keyword)
    );

    displayBooks(filtered);
}

displayBooks();