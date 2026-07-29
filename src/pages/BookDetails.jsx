import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getBook, reserveBook } from "../api";
import { useAuth } from "../context/AuthContext.jsx";

export default function BookDetails() {
  const { id } = useParams();
  const { token } = useAuth();
  const [book, setBook] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    getBook(id)
      .then(setBook)
      .catch((e) => setError(e.message));
  }, [id]);

  async function handleReserve() {
    setError("");
    setMessage("");
    try {
      await reserveBook(token, Number(id));
      setMessage("Reserved! You can view it on your account page.");
      // Refetch so the button reflects the book's new availability.
      const updated = await getBook(id);
      setBook(updated);
    } catch (e) {
      setError(e.message);
    }
  }

  if (error) return <p className="error">{error}</p>;
  if (!book) return <p>Loading…</p>;

  return (
    <section className="book-details">
      <img src={book.coverimage} alt={book.title} />
      <div className="book-info">
        <h1>{book.title}</h1>
        <h2 className="author">{book.author}</h2>
        <p>{book.description}</p>
        <p className="status">
          Status: {book.available ? "Available" : "Reserved"}
        </p>

        {!token ? (
          <p>
            Please <Link to="/login">log in</Link> to reserve this book.
          </p>
        ) : (
          <button onClick={handleReserve} disabled={!book.available}>
            {book.available ? "Reserve" : "Already reserved"}
          </button>
        )}

        {message && <p className="success">{message}</p>}
        <p>
          <Link to="/books">← Back to catalog</Link>
        </p>
      </div>
    </section>
  );
}
