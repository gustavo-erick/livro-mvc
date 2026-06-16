const bookModel = require("../models/bookModel");

function listBooks(req, res) {
  const books = bookModel.listBooks();
  return res.status(200).json(books);
}

function findBookById(req, res) {
  const id = Number(req.params.id);

  const book = bookModel.findBookById(id);

  if (!book) {
    return res.status(404).json({ message: "Livro não foi encontrado" });
  }

  return res.status(200).json(book);
}

function createBook(req, res) {
  const { titulo, autor } = req.body;

  if (!titulo || !autor) {
    return res.status(400).json({ message: "Título e autor são obrigatórios" });
  }

  const newBook = bookModel.createBook(titulo, autor);

  return res.status(201).json(newBook);
}

function updateBook(req, res) {
  const id = Number(req.params.id);
  const { titulo, autor } = req.body;

  const updatedBook = bookModel.updateBook(id, titulo, autor);

  if (!updatedBook) {
    return res.status(404).json({ message: "Livro não foi encontrado" });
  }

  return res.status(200).json(updatedBook);
}

function deleteBook(req, res) {
  const id = Number(req.params.id);

  const deletedBook = bookModel.deleteBook(id);

  if (!deletedBook) {
    return res.status(404).json({ message: "Livro não foi encontrado" });
  }

  return res.status(200).json({
    message: "Livro excluído com sucesso",
    livro: deletedBook
  });
}

module.exports = {
  listBooks,
  findBookById,
  createBook,
  updateBook,
  deleteBook
};