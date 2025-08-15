import React from "react";
import { FaLinkedin, FaInstagram, FaGithub, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        
        {/* Left Side */}
        <p className="text-sm">
          © {new Date().getFullYear()} Gym Web App. All rights reserved.
        </p>

        {/* Right Side */}
        <div className="flex gap-6 text-3xl">
          <a
            href="https://linkedin.com/in/agyemang-foster-4a75282a1"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-colors"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://instagram.com/old_remedy?igsh=MXF0cTR6MHp0czgwZw"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition-colors"
          >
            <FaInstagram />
          </a>
          <a
            href="https://github.com/weekend567"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition-colors"
          >
            <FaGithub />
          </a>
          <a
            href="mailto:fosteragyemang657@gmail.com"
            className="hover:text-red-400 transition-colors"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>
    </footer>
  );
}

