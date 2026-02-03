let books = [];
 
function addBook() {
  const id = document.getElementById("bookId").value;
  const name = document.getElementById("bookName").value;
  const author = document.getElementById("author").value;
 
  if (id === "" || name === "" || author === "") {
    alert("Please fill all fields");
    return;
  }
 
  books.push({ id, name, author });
  displayBooks();
  clearFields();
}
 
function displayBooks() {
  const list = document.getElementById("bookList");
  list.innerHTML = "";
 
  books.forEach((book, index) => {
    list.innerHTML += `
<tr>
<td>${book.id}</td>
<td>${book.name}</td>
<td>${book.author}</td>
<td><button onclick="deleteBook(${index})">Delete</button></td>
</tr>`;
  });
}
 
function deleteBook(index) {
  books.splice(index, 1);
  displayBooks();
}
 
function clearFields() {
  document.getElementById("bookId").value = "";
  document.getElementById("bookName").value = "";
  document.getElementById("author").value = "";
}