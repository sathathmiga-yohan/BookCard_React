function BookCard(props) {
  return (
    <div className="book-card">
      <h2 className="title">{props.title}</h2>

      <p className="author"> By {props.author}</p>

      <p className="description">{props.description}</p>
    </div>
  );
}

export default BookCard;