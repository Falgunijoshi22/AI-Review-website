import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-md py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/" 
            className={`text-2xl font-semibold transition-all duration-300 ${
              scrolled 
                ? 'text-[#5a3fd9]' 
                : 'bg-clip-text text-transparent bg-gradient-to-r from-[#6d4aff] via-[#a56eff] to-[#8a63ff]'
            }`}
            onClick={closeMobileMenu}
          >
            ReviewAIPro
          </Link>

          {/* Mobile menu button */}
          <div 
            className="md:hidden flex items-center"
            onClick={toggleMenu}
          >
            <button 
              className="inline-flex items-center justify-center p-2 rounded-md focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {/* Hamburger icon */}
              <div className="space-y-2">
                <span 
                  className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${
                    isMenuOpen ? 'transform rotate-45 translate-y-1.5' : ''
                  } ${scrolled ? 'bg-gray-900' : 'bg-white'}`}
                ></span>
                <span 
                  className={`block h-0.5 w-6 bg-current transition-opacity duration-300 ${
                    isMenuOpen ? 'opacity-0' : 'opacity-100'
                  } ${scrolled ? 'bg-gray-900' : 'bg-white'}`}
                ></span>
                <span 
                  className={`block h-0.5 w-6 bg-current transition-transform duration-300 ${
                    isMenuOpen ? 'transform -rotate-45 -translate-y-1.5' : ''
                  } ${scrolled ? 'bg-gray-900' : 'bg-white'}`}
                ></span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 font-medium">
            <Link 
              to="/dashboard" 
              className={`text-sm font-normal transition-colors duration-200 ${
                scrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-indigo-200'
              }`}
            >
              Dashboard
            </Link>
            <Link 
              to="/features" 
              className={`text-sm font-normal transition-colors duration-200 ${
                scrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-indigo-200'
              }`}
            >
              Reviews
            </Link>
            <Link 
              to="/pricing" 
              className={`text-sm font-normal transition-colors duration-200 ${
                scrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-indigo-200'
              }`}
            >
             SEO
            </Link>
            <Link 
              to="/analytics" 
              className={`text-sm font-normal transition-colors duration-200 ${
                scrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-indigo-200'
              }`}
            >
             Analytics
            </Link>
            <Link 
              to="/settings" 
              className={`text-sm font-normal transition-colors duration-200 ${
                scrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-indigo-200'
              }`}
            >
             Settings
            </Link>

            <Link 
              to="/login" 
              className={`ml-4 px-5 py-3 text-sm font-medium bg-black text-white hover:bg-white/10 rounded-md transition-colors duration-200 ${
                scrolled 
                  ? 'text-indigo-600 border border-indigo-600 hover:bg-indigo-50' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className={`px-5 py-3 text-sm font-medium bg-black text-white hover:bg-white/10 rounded-md transition-colors duration-200 ${
                scrolled 
                  ? 'text-indigo-600 border border-indigo-600 hover:bg-indigo-50' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={`md:hidden fixed inset-y-0 right-0 w-64 bg-white transform ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out z-50 shadow-xl`}
      >
        <div className="pt-5 pb-6 px-5">
          <div className="flex items-center justify-between mb-8">
            <div className="text-2xl font-bold text-indigo-600">AI Review</div>
            <button 
              onClick={toggleMenu}
              className="text-gray-400 hover:text-gray-500 focus:outline-none"
            >
              <span className="sr-only">Close menu</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="space-y-3">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-indigo-600"
              onClick={closeMobileMenu}
            >
              Home
            </Link>
            <Link
              to="/features"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-indigo-600"
              onClick={closeMobileMenu}
            >
              Features
            </Link>
            <Link
              to="/pricing"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-indigo-600"
              onClick={closeMobileMenu}
            >
              Pricing
            </Link>
            <div className="pt-4 mt-4 border-t border-gray-200">
              <Link
                to="/login"
                className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-indigo-600 bg-white hover:bg-gray-50"
                onClick={closeMobileMenu}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="mt-4 w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                onClick={closeMobileMenu}
              >
                Sign Up
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;