import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Menu, X, User, Smartphone, IndianRupee, LogIn, Shield } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const { cartCount, cartTotal } = useCart();
  const { isLoggedIn, isAdmin, user } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Smartphones", path: "/mobiles" },
    { name: "About us", path: "/about" },
    { name: "Support", path: "/support" },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-white/5 ${
        scrolled ? "bg-slate-950/80 backdrop-blur-xl shadow-lg shadow-emerald-500/10 py-3" : "bg-transparent backdrop-blur-sm py-5"
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 group cursor-pointer flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Smartphone className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-lg leading-tight">Phone<span className="text-emerald-400">Wale</span></span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-white/5 px-2 py-1.5 rounded-full border border-white/5 backdrop-blur-md">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} className="px-5 py-2 text-sm text-slate-300 hover:text-white font-medium transition-all rounded-full hover:bg-emerald-500/20">
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3 lg:gap-5">
            
            {/* Admin Link */}
            {isAdmin && (
              <Link to="/admin" className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-all group"
                title="Admin Panel">
                <Shield className="w-5 h-5 text-emerald-400" />
              </Link>
            )}

            {/* Auth Button */}
            {isLoggedIn ? (
              <Link to="/profile" className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-slate-800/50 hover:bg-emerald-500/20 border border-slate-700 transition-all group">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-xs font-bold text-white">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>
                <span className="hidden lg:block text-sm text-slate-300 group-hover:text-emerald-400 font-medium max-w-[80px] truncate">{user?.name?.split(' ')[0]}</span>
              </Link>
            ) : (
              <Link to="/login" className="hidden sm:flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 hover:bg-emerald-500/20 border border-slate-700 transition-all group">
                <LogIn className="w-4 h-4 text-slate-300 group-hover:text-emerald-400" />
                <span className="text-sm text-slate-300 group-hover:text-emerald-400 font-medium">Login</span>
              </Link>
            )}

            {/* Cart */}
            <Link to="/cart" className="flex items-center gap-3 group cursor-pointer">
              <div className="relative">
                <div className="relative p-2.5 bg-slate-800/50 hover:bg-emerald-500/20 border border-slate-700 hover:border-emerald-500/50 rounded-full transition-all">
                  <ShoppingCart className="w-5 h-5 text-slate-300 group-hover:text-emerald-400" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-lg">
                      {cartCount}
                    </span>
                  )}
                </div>
              </div>
              <div className="hidden xl:flex flex-col items-start">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Total</span>
                <div className="flex items-center text-sm font-bold text-emerald-400">
                  <IndianRupee className="w-3 h-3 mr-0.5" />
                  <span>{cartTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </Link>

            {/* Mobile menu button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2 text-slate-300 hover:text-white">
              {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-slate-900/95 backdrop-blur-xl border border-white/5 rounded-2xl p-4 space-y-2">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-emerald-500/10 rounded-xl transition font-medium">
                {link.name}
              </Link>
            ))}
            <div className="border-t border-white/5 pt-2 mt-2">
              {isLoggedIn ? (
                <>
                  <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-emerald-500/10 rounded-xl transition font-medium">
                    My Profile
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-emerald-400 hover:bg-emerald-500/10 rounded-xl transition font-medium">
                      Admin Panel
                    </Link>
                  )}
                </>
              ) : (
                <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-emerald-400 hover:bg-emerald-500/10 rounded-xl transition font-medium">
                  Login / Register
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}