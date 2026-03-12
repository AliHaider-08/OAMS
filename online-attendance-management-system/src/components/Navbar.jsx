import { useState, useRef, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className="bg-green-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-white text-4xl font-bold">OAMS</span>
              <span className="text-primary-200 text-sm ml-2 hidden sm:inline">Online Attendance</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/">
              {({ isActive }) => (
                <div
                  className={
                    'relative group px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center ' +
                    (isActive
                      ? 'text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg scale-105'
                      : 'text-white hover:bg-primary-700 hover:text-white hover:scale-105')
                  }
                >
                  <span className="truncate">Home</span>
                  <span
                    className={
                      'absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-1 rounded-full bg-white transition-all duration-300 w-0 group-hover:w-10 ' +
                      (isActive ? 'w-10' : '')
                    }
                    aria-hidden
                  />
                </div>
              )}
            </NavLink>
            <NavLink to="/about">
              {({ isActive }) => (
                <div
                  className={
                    'relative group px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center ' +
                    (isActive
                      ? 'text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg scale-105'
                      : 'text-white hover:bg-primary-700 hover:text-white hover:scale-105')
                  }
                >
                  <span className="truncate">About</span>
                  <span
                    className={
                      'absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-1 rounded-full bg-white transition-all duration-300 w-0 group-hover:w-10 ' +
                      (isActive ? 'w-10' : '')
                    }
                    aria-hidden
                  />
                </div>
              )}
            </NavLink>
            <NavLink to="/contact">
              {({ isActive }) => (
                <div
                  className={
                    'relative group px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 flex items-center ' +
                    (isActive
                      ? 'text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg scale-105'
                      : 'text-white hover:bg-primary-700 hover:text-white hover:scale-105')
                  }
                >
                  <span className="truncate">Contact</span>
                  <span
                    className={
                      'absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-1 rounded-full bg-white transition-all duration-300 w-0 group-hover:w-10 ' +
                      (isActive ? 'w-10' : '')
                    }
                    aria-hidden
                  />
                </div>
              )}
            </NavLink>
          </div>

          <div className="hidden md:flex items-center">
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="text-white hover:bg-primary-700 px-3 py-2 rounded-md text-sm font-medium flex items-center transition-all duration-200 hover:scale-105"
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
              >
                Account
                <svg
                  className="ml-2 h-4 w-4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M19 9l-7 7-7-7"></path>
                </svg>
              </button>

              {dropdownOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="py-1" role="menu">
                    <Link
                      to="/signin"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-accent-50 hover:text-primary-600 transition-all duration-200 hover:translate-x-1"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/signup"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-accent-50 hover:text-primary-600 transition-all duration-200 hover:translate-x-1"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="text-white hover:bg-primary-700 p-2 rounded-md transition-all duration-200 hover:scale-110"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {dropdownOpen && (
        <div className="md:hidden bg-primary-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" end onClick={() => setDropdownOpen(false)}>
              {({ isActive }) => (
                <div
                  className={
                    'relative group block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ' +
                    (isActive
                      ? 'text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md'
                      : 'text-white hover:bg-primary-700 hover:text-white hover:scale-105 hover:translate-x-1')
                  }
                >
                  <span>Home</span>
                  <span
                    className={
                      'absolute -bottom-1 left-4 h-1 rounded-full bg-white transition-all duration-300 w-0 group-hover:w-6 ' +
                      (isActive ? 'w-6' : '')
                    }
                    aria-hidden
                  />
                </div>
              )}
            </NavLink>
            <NavLink to="/about" onClick={() => setDropdownOpen(false)}>
              {({ isActive }) => (
                <div
                  className={
                    'relative group block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ' +
                    (isActive
                      ? 'text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md'
                      : 'text-white hover:bg-primary-700 hover:text-white hover:scale-105 hover:translate-x-1')
                  }
                >
                  <span>About</span>
                  <span
                    className={
                      'absolute -bottom-1 left-4 h-1 rounded-full bg-white transition-all duration-300 w-0 group-hover:w-6 ' +
                      (isActive ? 'w-6' : '')
                    }
                    aria-hidden
                  />
                </div>
              )}
            </NavLink>
            <NavLink to="/contact" onClick={() => setDropdownOpen(false)}>
              {({ isActive }) => (
                <div
                  className={
                    'relative group block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ' +
                    (isActive
                      ? 'text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-md'
                      : 'text-white hover:bg-primary-700 hover:text-white hover:scale-105 hover:translate-x-1')
                  }
                >
                  <span>Contact</span>
                  <span
                    className={
                      'absolute -bottom-1 left-4 h-1 rounded-full bg-white transition-all duration-300 w-0 group-hover:w-6 ' +
                      (isActive ? 'w-6' : '')
                    }
                    aria-hidden
                  />
                </div>
              )}
            </NavLink>
            <Link
              to="/signin"
              className="text-white hover:bg-primary-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 hover:scale-105 hover:translate-x-1"
              onClick={() => setDropdownOpen(false)}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="text-white hover:bg-primary-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 hover:scale-105 hover:translate-x-1"
              onClick={() => setDropdownOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
