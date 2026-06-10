// components/homepage/Navbar.jsx
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useUser, useLogout } from "../../hooks/useAuth";

const Navbar = () => {
  const [scrolled, setScrolled]       = useState(false);
  const [menuOpen, setMenuOpen]       = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const { cartCount }                 = useCart();
  const { user, isAdmin, isLoggedIn, isLoading } = useUser();
  const { logout }                    = useLogout();
  const navigate                      = useNavigate();
  const dropdownRef                   = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const navLinks = [
    { label: "HOME",        to: "/" },
    { label: "COLLECTIONS", to: "/collections" },
    { label: "ACCESSORIES", to: "/accessories" },
    { label: "BAGS",        to: "/bags" },
  ];

  const handleAccountClick = () => {
    if (!isLoggedIn) { navigate("/auth/login"); return; }
    setAccountOpen((v) => !v);
  };

  const handleLogout = async () => {
    setAccountOpen(false);
    await logout();
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-sm" : "bg-white"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between h-14">

        {/* Logo */}
        <Link to="/" className="font-display text-xl tracking-[0.18em] font-medium text-black">
          ATELIER
        </Link>

        {/* Nav Links — desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(({ label, to }) => (
            <li key={label}>
              <Link
                to={to}
                className="text-[11px] tracking-[0.18em] font-normal text-black hover:opacity-60 transition-opacity duration-200"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-5">

          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-black hover:opacity-60 transition-opacity"
            aria-label="Cart"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </Link>

          {/* Account — dropdown when logged in, redirect when logged out */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={handleAccountClick}
              className="text-black hover:opacity-60 transition-opacity"
              aria-label="Account"
            >
              {/* Show filled icon when logged in */}
              {isLoggedIn ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="0">
                  <path d="M12 12c2.7 0 4-1.8 4-4s-1.3-4-4-4-4 1.8-4 4 1.3 4 4 4zm0 2c-4 0-8 2-8 4v1h16v-1c0-2-4-4-8-4z" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              )}
            </button>

            {/* Dropdown — only when logged in */}
            {isLoggedIn && accountOpen && (
              <div className="absolute right-0 top-full mt-3 w-52 bg-white border border-gray-100 shadow-sm z-50">
                {/* User info */}
                <div className="px-4 py-3 border-b border-gray-100">
                  <p className="text-[11px] font-medium text-black tracking-wide truncate">
                    {user?.name}
                  </p>
                  <p className="text-[10px] text-gray-400 truncate mt-0.5">{user?.email}</p>
                  {isAdmin && (
                    <span className="inline-block mt-1.5 text-[9px] tracking-[0.15em] bg-black text-white px-2 py-0.5">
                      ADMIN
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="py-1">
                  <Link
                    to="/account"
                    onClick={() => setAccountOpen(false)}
                    className="block px-4 py-2.5 text-[11px] tracking-[0.12em] text-gray-600 hover:text-black hover:bg-gray-50 transition-colors"
                  >
                    MY ACCOUNT
                  </Link>
                  <Link
                    to="/track-order"
                    onClick={() => setAccountOpen(false)}
                    className="block px-4 py-2.5 text-[11px] tracking-[0.12em] text-gray-600 hover:text-black hover:bg-gray-50 transition-colors"
                  >
                    TRACK ORDER
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setAccountOpen(false)}
                      className="block px-4 py-2.5 text-[11px] tracking-[0.12em] text-gray-600 hover:text-black hover:bg-gray-50 transition-colors"
                    >
                      ADMIN DASHBOARD
                    </Link>
                  )}
                </div>

                {/* Logout */}
                <div className="border-t border-gray-100 py-1">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2.5 text-[11px] tracking-[0.12em] text-red-500 hover:bg-red-50 transition-colors"
                  >
                    SIGN OUT
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-black"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" />
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-6">
          <ul className="flex flex-col gap-5">
            {navLinks.map(({ label, to }) => (
              <li key={label}>
                <Link
                  to={to}
                  className="text-[11px] tracking-[0.18em] font-medium text-black"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="border-t border-gray-100 pt-4 mt-1">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="text-[11px] tracking-[0.18em] font-medium text-red-500"
                >
                  SIGN OUT
                </button>
              ) : (
                <Link
                  to="/auth/login"
                  className="text-[11px] tracking-[0.18em] font-medium text-black"
                  onClick={() => setMenuOpen(false)}
                >
                  SIGN IN
                </Link>
              )}
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;