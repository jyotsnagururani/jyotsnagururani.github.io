import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleStorageChange = () => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      setUser(storedUser);
    };

    handleStorageChange(); // initial load
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  function handleLogout() {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/my-project");
  }

  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="text-2xl font-bold text-indigo-600">SoftDef</div>
        <nav className="hidden md:flex gap-6">
          <Link to="/my-project" className="hover:text-indigo-600">Home</Link>
          <Link to="/products" className="hover:text-indigo-600">Products</Link>
          <Link to="/developers" className="hover:text-indigo-600">Developers</Link>
          <Link to="/contact" className="hover:text-indigo-600">Contact</Link>
        </nav>

        <div className="flex items-center gap-3">
          {!user ? (
            <>
              <Link
                to="/signup"
                className="px-3 py-1 rounded bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition"
              >
                Register
              </Link>
              <Link
                to="/signin"
                className="px-3 py-1 rounded border border-indigo-600 text-indigo-600 text-sm hover:bg-indigo-50 transition"
              >
                Login
              </Link>
            </>
          ) : (
            <>
              <span className="text-gray-800 font-medium">Hello, {user.name}</span>
              <button
                onClick={handleLogout}
                className="px-3 py-1 rounded bg-red-500 text-white text-sm hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
