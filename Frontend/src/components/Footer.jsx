/* eslint-disable no-unused-vars */
import React from "react";

function Footer() {
  return (
    <footer className="w-full mt-auto bg-gradient-to-r from-blue-100 via-indigo-50 to-pink-100 py-4 shadow-inner border-t border-blue-200/50 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <hr className="w-1/2 mb-2 border-0 h-px bg-gradient-to-r from-blue-300 via-indigo-400 to-pink-200" />
        <h1 className="text-base md:text-lg font-bold text-blue-700 text-center mb-2">
          Word Converter to PDF App
        </h1>
        <p className="text-xs text-gray-400 text-center">
          Copyright © 2025 – All rights reserved by Kunal Raj Pandey
        </p>
      </div>
    </footer>
  );
}

export default Footer;
