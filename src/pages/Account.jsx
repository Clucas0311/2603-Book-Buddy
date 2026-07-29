import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getReservations, returnBook } from "../api";
import { useAuth } from "../context/AuthContext.jsx";

export default function Account() {
  const { token, user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [error, setError] = useState("");

  // Load the logged-in user's reservations.
  useEffect(() => {
    if (!token) return;
    getReservations(token)
      .then(setReservations)
      .catch((e) => setError(e.message));
  }, [token]);

  async function handleReturn(reservationId) {
    setError("");
    try {
      await returnBook(token, reservationId);
      // Drop the returned book from the list without a full refetch.
      setReservations((prev) => prev.filter((r) => r.id !== reservationId));
    } catch (e) {
      setError(e.message);
    }
  }

  // Signed-out view.
  if (!token) {
    return (
      <section>
        <h1>Account</h1>
        <p>
          Please <Link to="/login">log in</Link> or{" "}
          <Link to="/register">register</Link> to view your account.
        </p>
      </section>
    );
  }

  return (
    <section>
      <h1>My Account</h1>
      {user && (
        <p className="profile">
          {user.firstname} {user.lastname} — {user.email}
        </p>
      )}

      <h2>My Reservations</h2>
      {error && <p className="error">{error}</p>}
      {reservations.length === 0 ? (
        <p>You have no reserved books.</p>
      ) : (
        <ul className="reservation-list">
          {reservations.map((r) => (
            <li key={r.id}>
              <img src={r.coverimage} alt={r.title} />
              <div>
                <h3>{r.title}</h3>
                <p className="author">{r.author}</p>
              </div>
              <button onClick={() => handleReturn(r.id)}>Return</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
