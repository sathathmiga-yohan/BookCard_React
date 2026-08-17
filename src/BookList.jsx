import BookCard from "./BookCard";

function BookList(props) {
  return (
    <div className="book-grid">
      {/* Orey oru small code block eluthina pothum, array-la 10 books irunthalum seri, 1000 books irunthalum seri, ellame automatic-ah screen-la vanthu nikkum. */}
      {props.books.map((book) => (
        <BookCard
          title={book.title}
          author={book.author}
          description={book.description}
        />
      ))}
    </div>
  );
}

export default BookList;