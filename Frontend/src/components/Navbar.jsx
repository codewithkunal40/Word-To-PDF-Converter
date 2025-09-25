/* eslint-disable no-unused-vars */
import React, { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-400 shadow-md fixed w-full z-20 top-0 left-0 border-b border-gray-100">
      <div className="container max-w-7xl mx-auto px-4 sm:px-8 py-2 flex justify-between items-center h-16">
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 drop-shadow-lg leading-tight flex items-center flex-grow">
          <span className="text-green-600">Word</span>{" "}
          <span className="italic text-yellow-500 mx-1">Converter</span>
          <span className="inline-block mx-1 w-8 md:w-12 border-b-4 border-yellow-400 rounded"></span>
          <span className="text-gray-700 mr-1">to</span>{" "}
          <span className="text-blue-600">PDF</span>
        </h1>

        <div className="hidden md:block">
          <a
            href="#"
            className="text-lg font-bold text-black px-4 py-2 rounded-lg transition-all duration-300 hover:bg-green-50 hover:text-green-600 shadow hover:scale-105"
          >
            Home
          </a>
        </div>

        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-black hover:bg-green-50 hover:text-green-600 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-600 ml-4"
          aria-controls="mobile-menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="sr-only">Open main menu</span>
          {!menuOpen ? (
            <svg
              className="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8h16M4 16h16"
              />
            </svg>
          ) : (
            <svg
              className="block h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-blue-300 border-t border-gray-200 shadow-inner">
          <a
            href="#"
            className="block px-6 py-4 text-black font-bold hover:bg-green-50 hover:text-green-600 transition"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
