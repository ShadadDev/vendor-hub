// src/components/Navbar.jsx
import { useState } from "react";
import {
  Home,
  ShoppingBag,
  Users,
  UserPlus,
  ShoppingCart,
  User,
  Menu,
  X,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", icon: <Home className="w-5 h-5" />, href: "/" },
    { name: "Products", icon: <ShoppingBag className="w-5 h-5" />, href: "/products" },
    { name: "Influencers", icon: <Users className="w-5 h-5" />, href: "/influencers" },
    { name: "Affiliates", icon: <UserPlus className="w-5 h-5" />, href: "/affiliates" },
    { name: "Cart", icon: <ShoppingCart className="w-5 h-5" />, href: "/cart" },
    { name: "Profile", icon: <User className="w-5 h-5" />, href: "/profile" },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center space-x-2 text-blue-600 font-bold text-xl">
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          <span>VendorHub</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative group flex items-center space-x-1 text-gray-700 transition-all duration-300 py-2"
            >
              {item.icon}
              <span>{item.name}</span>
              
              {/* Hover animation line */}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Mobile Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-gray-700 hover:text-blue-600 transition-colors duration-300"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-inner">
          <div className="flex flex-col space-y-1 p-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 rounded-md p-3"
                onClick={() => setMenuOpen(false)}
              >
                {item.icon}
                <span className="font-medium">{item.name}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}