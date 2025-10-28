import React from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { getSession, clearSession } from "../utils/storage";
import { showToast } from "../utils/toast";

export default function Layout() {
  const navigate = useNavigate();
  const session = getSession();

  const handleLogout = () => {
    clearSession();
    showToast("Logged out successfully.", "info");
    navigate("/auth/login");
  };

  return (
    <>
      {/* ===== HEADER ===== */}
      <header className="site-header bg-white shadow-sm sticky top-0 z-50">
        <div className="container flex items-center justify-between py-4 px-6 max-w-[1440px] mx-auto">
          {/* Brand / Logo */}
          <div className="brand text-xl font-semibold tracking-tight">
            <Link to="/" className="brand-link text-primary hover:opacity-80">
              TicketApp
            </Link>
          </div>

          {/* Navigation */}
          <nav
            className="main-nav flex gap-4 text-sm font-medium items-center"
            aria-label="Main Navigation"
          >
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>

            {session ? (
              <>
                <Link
                  to="/dashboard"
                  className="hover:text-primary transition-colors"
                >
                  Dashboard
                </Link>
                <Link
                  to="/tickets"
                  className="hover:text-primary transition-colors"
                >
                  Tickets
                </Link>
                <button
                  onClick={handleLogout}
                  className="link-button text-red-600 hover:text-red-700 font-medium transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/auth/login"
                  className="hover:text-primary transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/auth/signup"
                  className="px-3 py-1 bg-primary text-white rounded-full text-sm font-semibold hover:opacity-90 transition"
                >
                  Get Started
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* ===== MAIN CONTENT ===== */}
      <main className="container max-w-[1440px] mx-auto px-6 py-8 min-h-[70vh]">
        <Outlet />
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="site-footer bg-gray-50 py-6 mt-12 border-t">
        <div className="container text-center text-sm text-gray-600">
          © {new Date().getFullYear()} <span className="font-semibold">TicketApp</span> — HNG Stage 2
        </div>
      </footer>
    </>
  );
}
