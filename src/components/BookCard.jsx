import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

export default function BookCard({ book }) {
  return (
    <div className="book-card">
      <img src={book.coverimage} alt={book.title} className="book-cover" />
      <div className="book-info">
        <h3>{book.title}</h3>
        <p>
          <em>by {book.author}</em>
        </p>
        <span
          className={`status-badge ${book.available ? "available" : "unavailable"}`}
        >
          {book.available ? "🟢 Available" : "🔴 Checked Out"}
        </span>
        <Link to={`/books/${book.id}`}>
          <button style={{ marginTop: "auto", width: "100%" }}>
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}
