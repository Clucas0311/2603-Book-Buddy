import { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const API_URL = import.meta.env.VITE_API_URL;

export default function SingleBook() {
  const { id } = useParams();
  const { token } = useContext(AuthContext);
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/books/${id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("API Response Data:", data); // <-- ADD THIS
        setBook(data.book ? data.book : data);
      });
  }, [id]);

  const handleReserve = async () => {
    try {
      const response = await fetch(`${API_URL}/reservations`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ bookId: book.id }),
      });
      if (response.ok) {
        alert("Yay! The book has been successfully reserved");
        setBook({ ...book, available: false });
      }
    } catch (error) {
      console.error(error);
    }
  };
  if (!book) return <p>Loading book details...</p>;

  return (
    <div className="book-details">
      <img src={book.coverimage || book.coverImage} alt={book.title} />
      <h2>{book.title}</h2>
      <h3>By {book.author}</h3>
      <p>{book.description}</p>

      {token ? (
        <button onClick={handleReserve} disabled={!book.available}>
          {book.available ? "Reserve This Book" : "Not Available"}
        </button>
      ) : (
        <p>
          <em>Please log in or register to reserve this book.</em>
        </p>
      )}
    </div>
  );
}
