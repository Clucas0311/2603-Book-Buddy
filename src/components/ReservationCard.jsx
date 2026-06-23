import { Link } from "react-router-dom";

export default function ReservationCard({ reservation, onReturn }) {
  return (
    <div className="book-card">
      <img
        src={reservation.coverimage}
        alt={reservation.title}
        className="book-cover"
      />
      <div className="book-info">
        <h3>{reservation.title}</h3>
        <p>
          <em>by {reservation.author}</em>
        </p>

        {/* Return Button triggers the handler passed from Account page */}
        <button
          onClick={() => onReturn(reservation.id)}
          style={{
            backgroundColor: "#c0392b",
            marginTop: "auto",
            width: "100%",
          }}
        >
          Return Book
        </button>
      </div>
    </div>
  );
}
