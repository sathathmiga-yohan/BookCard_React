import BookList from "./BookList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>My Book Collection</h1>

      <BookList
        books={[
          {
            title: "The Alchemist",
            author: "Paulo Coelho",
            description: "A story about following your dreams."
          },
          {
            title: "Harry Potter",
            author: "J.K. Rowling",
            description: "A story about a young wizard."
          },
          {
            title: "Ponniyin Selvan",
            author: "Kalki ",
            description: "A historical fiction novel detailing the early life of Arulmozhivarman, who later became the great Chola Emperor Rajaraja Chola I.."
          }
        ]}
      />
    </div>
  );
}

export default App;