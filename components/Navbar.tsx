"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-green-700 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold hover:text-green-100">
            🕌 Daily Hadith
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="hover:text-green-200 transition">
              Beranda
            </Link>
            
            {session?.user ? (
              <>
                {session.user.role === "admin" && (
                  <Link
                    href="/admin"
                    className="hover:text-green-200 transition"
                  >
                    Admin Dashboard
                  </Link>
                )}
                <span className="text-green-200">
                  Halo, {session.user.name || session.user.email}
                </span>
                <button
                  onClick={() => signOut()}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hover:text-green-200 transition"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="bg-white text-green-700 hover:bg-green-100 px-4 py-2 rounded transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link
              href="/"
              className="block hover:text-green-200 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              Beranda
            </Link>
            
            {session?.user ? (
              <>
                {session.user.role === "admin" && (
                  <Link
                    href="/admin"
                    className="block hover:text-green-200 transition"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Admin Dashboard
                  </Link>
                )}
                <span className="block text-green-200">
                  Halo, {session.user.name || session.user.email}
                </span>
                <button
                  onClick={() => {
                    signOut();
                    setIsMenuOpen(false);
                  }}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition w-full text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="block hover:text-green-200 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="block bg-white text-green-700 hover:bg-green-100 px-4 py-2 rounded transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
