import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Books from "./pages/Books";
import AddBook from "./pages/Addbook";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const navigate = useNavigate();

  useEffect(() => {
    // Just to trigger re-render when user changes
  }, [user]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="app-container">
      <header>
        <div>
          <Link to="/">📚 Books</Link>
          {!user && <Link to="/register">Register</Link>}
          {!user && <Link to="/login">Login</Link>}
          {user && user.role === "admin" && <Link to="/add">Add Book</Link>}
        </div>
        <div>
          {user && <button onClick={logout}>Logout</button>}
          {user && (
            <span style={{ marginLeft: "10px" }}>
              Hi, {user.name} ({user.role})
            </span>
          )}
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Books />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/add" element={<AddBook user={user} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
