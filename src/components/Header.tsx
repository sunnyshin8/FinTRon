'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="flex-shrink-0 bg-white rounded-lg p-1">
              <img 
                src="/favicon-32x32.png" 
                alt="FinTRon Logo" 
                className="w-8 h-8 rounded"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold">FinTRon</h1>
              <p className="text-blue-200 text-sm">AI Banking Assistant</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className="text-blue-100 hover:text-white transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium"
            >
              Home
            </Link>
            <Link 
              href="#features" 
              className="text-blue-100 hover:text-white transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium"
            >
              Features
            </Link>
            <Link 
              href="#contact" 
              className="text-blue-100 hover:text-white transition-colors duration-200 px-3 py-2 rounded-md text-sm font-medium"
            >
              Contact
            </Link>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-blue-200 hover:text-white p-2 rounded-md">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}