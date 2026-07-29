import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Catalog from "./pages/Catalog.jsx";
import BookDetails from "./pages/BookDetails.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Account from "./pages/Account.jsx";

export default function App() {
  return (
    <>
      <NavBar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Catalog />} />
          <Route path="/books" element={<Catalog />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </main>
    </>
  );
}
