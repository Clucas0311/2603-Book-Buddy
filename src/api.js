// Central place for all Book Buddy API calls.
const API = "https://fsa-book-buddy-b6e748d1380d.herokuapp.com/api";

/**
 * Small fetch wrapper: attaches JSON handling and throws a useful error
 * message when the API responds with a non-2xx status.
 */
async function request(path, options = {}) {
  const response = await fetch(API + path, options);

  // DELETE returns 204 No Content — nothing to parse.
  if (response.status === 204) return null;

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.message || `Request failed (${response.status})`);
  }
  return data;
}

function authHeaders(token) {
  return { Authorization: `Bearer ${token}` };
}

// --- Books (public) ---
export function getBooks() {
  return request("/books");
}

export function getBook(id) {
  return request(`/books/${id}`);
}

// --- Auth ---
export function registerUser(credentials) {
  return request("/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
}

export function loginUser(credentials) {
  return request("/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials),
  });
}

export function getMe(token) {
  return request("/users/me", { headers: authHeaders(token) });
}

// --- Reservations (require a logged-in user) ---
export function getReservations(token) {
  return request("/reservations", { headers: authHeaders(token) });
}

export function reserveBook(token, bookId) {
  return request("/reservations", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders(token) },
    body: JSON.stringify({ bookId }),
  });
}

export function returnBook(token, reservationId) {
  return request(`/reservations/${reservationId}`, {
    method: "DELETE",
    headers: authHeaders(token),
  });
}
