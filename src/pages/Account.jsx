import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import ReservationCard from "../components/ReservationCard";

const API_URL = import.meta.env.VITE_API_URL;

export default function Account() {
  const { token, user, logout } = useContext(AuthContext);
  const [reservations, setReservations] = useState([]);

  //grab RES if logged in

  useEffect(() => {
    if (token) {
      fetch(`${API_URL}/reservations`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
        .then((res) => res.json())
        .then((data) => setReservations(data.reservations || data || {}))
        .catch((error) => console.error(error));
    }
  }, [token]);

  const handleReturn = async (reservationId) => {
    try {
      const response = await fetch(`${API_URL}/reservations/${reservationId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        setReservations(reservations.filter((res) => res.id !== reservationId));
        alert("Book Returned, ready for a new one?");
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (!token) {
    return (
      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <h2> Access denied</h2>
        <p>
          {" "}
          Please <Link to="/login">Login</Link>or
          <Link to="register">Register</Link> to view your library account!{" "}
        </p>
      </div>
    );
  }
  return (
    <div className="account-container">
      <h2>WElcome Back, {user?.firstname || "Reader"}! </h2>
      <p>Email: {user?.email}</p>

      <h3 style={{ marginTop: "2rem" }}>Here, your current reservations</h3>
      {reservations.length === 0 ? (
        <p> You don't have any books checked out yet!</p>
      ) : (
        <div className="book-grid">
          {reservations.map((res) => (
            <div key={res.id} className="book-card">
              <img
                src={res.coverimage}
                alt={res.title}
                className="book-cover"
              />
              <div className="book-info">
                <h3>{res.title}</h3>
                <p>
                  <em>by {res.author}</em>
                </p>
                <button
                  onClick={() => handleReturn(res.id)}
                  style={{ backgroundColor: "#c0392b", marginTop: "auto" }}
                >
                  Return Book
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
