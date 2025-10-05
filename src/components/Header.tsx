'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-slate-950/95 backdrop-blur-xl border-b border-white/10 shadow-2xl' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg blur-sm opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-black text-xl">N</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-white leading-none">NonnoTech</span>
              <span className="text-xs text-indigo-300 leading-none">Enterprise Solutions</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#products" className="text-sm text-gray-300 hover:text-white transition-colors font-medium">
              Products
            </Link>
            <Link href="#consulting" className="text-sm text-gray-300 hover:text-white transition-colors font-medium">
              Consulting
            </Link>
            <Link href="#case-studies" className="text-sm text-gray-300 hover:text-white transition-colors font-medium">
              Case Studies
            </Link>
            <Link href="#about" className="text-sm text-gray-300 hover:text-white transition-colors font-medium">
              About
            </Link>
            <Link href="#contact" className="text-sm text-gray-300 hover:text-white transition-colors font-medium">
              Contact
            </Link>
            <Link 
              href="/admin" 
              className="px-6 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-semibold hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg hover:shadow-indigo-500/50"
            >
              Get Started Free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <div className="flex flex-col space-y-4">
              <Link href="#products" className="text-gray-300 hover:text-white transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Products
              </Link>
              <Link href="#consulting" className="text-gray-300 hover:text-white transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Consulting
              </Link>
              <Link href="#case-studies" className="text-gray-300 hover:text-white transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Case Studies
              </Link>
              <Link href="#about" className="text-gray-300 hover:text-white transition-colors" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
              <Link href="#contact" className="text-gray-300 hover:text-white transition-colors" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>
              <Link 
                href="/admin" 
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-center font-semibold"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started Free
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
