import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBooks } from "../api";

export default function Catalog() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <h1>Catalog</h1>
      <input
        className="search"
        type="search"
        placeholder="Search for a book..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading books…</p>}
      {error && <p className="error">{error}</p>}

      <ul className="book-grid">
        {filtered.map((book) => (
          <li key={book.id} className="book-card">
            <Link to={`/books/${book.id}`}>
              <img src={book.coverimage} alt={book.title} />
              <h3>{book.title}</h3>
              <p className="author">{book.author}</p>
            </Link>
          </li>
        ))}
      </ul>

      {!loading && !error && filtered.length === 0 && <p>No books found.</p>}
    </section>
  );
}
