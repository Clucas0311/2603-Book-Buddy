import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

//components
import Navbar from "./components/Navbar";

//pages
import AllBooks from "./pages/AllBooks";
import Account from "./pages/Account";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SingleBook from "./pages/SingleBook";

function App() {
  return (
    <AuthProvider>
      <Router>
        {/* //navbar visible always */}
        <Navbar />
        {/* /*main content */}
        <main className="container">
          <Routes>
            {/* /Catalog */}
            <Route path="/" element={<AllBooks />} />
            <Route path="/books" element={<AllBooks />} />
            <Route path="/books/:id" element={<SingleBook />} />

            {/* /*user & auth routes */}
            <Route path="/account" element={<Account />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </main>
      </Router>
    </AuthProvider>
  );
}
export default App;
