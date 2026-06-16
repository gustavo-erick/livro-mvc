let books = [
  {
    id: 1,
    titulo: "Ensaio Sobre a Cegueira",
    autor: "José Saramago"
  },
  {
    id: 2,
    titulo: "O Príncipe",
    autor: "Nicolau Maquiavel"
  }
];

function listBooks() {
  return books;
}

function findBookById(id) {
  return books.find(book => book.id === id);
}

function createBook(titulo, autor) {
  const newBook = {
    id: books.length + 1,
    titulo,
    autor
  };

  books.push(newBook);
  return newBook;
}

function updateBook(id, titulo, autor) {
  const book = findBookById(id);

  if (!book) {
    return null;
  }

  book.titulo = titulo;
  book.autor = autor;

  return book;
}

function deleteBook(id) {
  const index = books.findIndex(book => book.id === id);

  if (index === -1) {
    return null;
  }

  const deletedBook = books.splice(index, 1);

  return deletedBook[0];
}

module.exports = {
  listBooks,
  findBookById,
  createBook,
  updateBook,
  deleteBook
};