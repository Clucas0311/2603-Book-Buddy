import { useState, useEffect } from "react";
import BookCard from "../components/BookCard";

const API_URL = import.meta.env.VITE_API_URL;

export default function AllBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/books`)
      .then((res) => res.json())
      .then((data) => {
        setBooks(Array.isArray(data) ? data : data.books || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("unable to fetch books:", error);
        setLoading(false);
      });
  }, []);

  //submitt button
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setActiveSearch(searchQuery);
  };

  // filtering the book for search
  const filteredBooks = books.filter((book) => {
    const titleMatch = book.title
      ?.toLowerCase()
      .includes(activeSearch.toLocaleLowerCase());
    const authorMatch = book.author
      ?.toLowerCase()
      .includes(activeSearch.toLocaleLowerCase());

    return titleMatch || authorMatch;
  });

  if (loading) return <p>Loading Catalog...</p>;
  return (
    <div>
      <h2>LIBRARY CATALOG</h2>

      {/* //add the search box and button in a form */}
      <form
        onSubmit={handleSearchSubmit}
        className="search-container"
        style={{ marginBottom: "2rem", display: "flex", gap: "0.5rem" }}
      >
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="book-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => <BookCard key={book.id} book={book} />)
        ) : (
          <p>No books match your search criteria.</p>
        )}
      </div>
    </div>
  );
}
