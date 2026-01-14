import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import React from "react";
import { logout } from "../features/auth/authSlice";
import Gig from "../../../backend/src/models/Gig";


export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s) => s.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="flex justify-between items-center p-4 bg-gray-900 text-white">
      {/* Logo */}
      <Link to="/" className="font-bold text-xl">
        FreelancerHub
      </Link>

      {/* Links */}
      <div className="flex items-center space-x-5">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>

        {user && (
          <>
            <Link to="/create-gig">Create Gig</Link>
            <Link to="/Gig">My Gigs</Link>
          </>
        )}

        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {user && (
          <>
            <span className="text-green-400 font-semibold">
              {user.name}
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
