import React from 'react'

const Header = () => {
  return (
    <header className="flex justify-between items-center py-4 px-8 bg-white shadow-sm">
      <div className="flex items-center gap-2">
        <span className="font-semibold text-lg">Skilline</span>
      </div>

      <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
        <a href="#home" className="hover:text-gray-900">Home</a>
        <a href="#careers" className="hover:text-gray-900">Careers</a>
        <a href="#blog" className="hover:text-gray-900">Blog</a>
        <a href="#about" className="hover:text-gray-900">About Us</a>
      </nav>

      <div className="flex items-center gap-3">
        <button className="hidden md:inline px-4 py-2 rounded-full border text-sm">
          Login
        </button>
        <button className="px-4 py-2 rounded-full text-white bg-blue-600 text-sm">
          Sign Up
        </button>
      </div>
    </header>
  )
}

// ВОТ ИСПРАВЛЕНИЕ:
export default Header