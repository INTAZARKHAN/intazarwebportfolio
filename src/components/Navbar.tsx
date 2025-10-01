"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold text-green-700">
          MyPortfolio
        </Link>

        {/* Navigation Links */}
        <div className="space-x-6">
          <Link
            href="/"
            className="text-gray-700 hover:text-green-700 font-medium transition"
          >
            Home
          </Link>
          <Link
            href="/services"
            className="text-gray-700 hover:text-green-700 font-medium transition"
          >
            Services
          </Link>
          <Link
            href="/portfolio"
            className="text-gray-700 hover:text-green-700 font-medium transition"
          >
            Portfolio
          </Link>
          <Link
            href="/about"
            className="text-gray-700 hover:text-green-700 font-medium transition"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-gray-700 hover:text-green-700 font-medium transition"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
