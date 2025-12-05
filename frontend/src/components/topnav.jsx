import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useSidebar } from '../contexts/SidebarContext';

export default function TopNav({ isScrolled = false }){
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggleSidebar, sidebarOpen } = useSidebar();
  
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/startups', label: 'Startups' },
    { path: '/contact', label: 'Contact' }
  ];

  const isDashboard = location.pathname === '/dashboard';
  const isLoginPage = location.pathname === '/login' || 
                      location.pathname === '/admin-login' || 
                      location.pathname === '/subadmin-login' || 
                      location.pathname === '/employee-login' || 
                      location.pathname === '/intern-login';

  return (
    <header className={`w-full bg-white fixed top-0 left-0 right-0 z-20 transition-all duration-300 ${isScrolled ? 'shadow-md' : ''}`}>
      <div className={`${location.pathname === '/' || location.pathname === '/about' || location.pathname === '/services' || location.pathname === '/startups' || location.pathname === '/contact' || location.pathname === '/login' ? 'max-w-7xl mx-auto px-4 md:px-6' : 'px-4 md:px-6'}`}>
        {/* Top row with hamburger, logo, nav, and SSO Login */}
        <div className="flex items-center justify-between py-4 relative">
          {/* Left side: Hamburger Menu + Logo */}
          <div className="flex items-center gap-3 md:gap-4">
            {/* Hamburger Menu Icon - Toggle Sidebar - Hidden on login pages */}
            {!isLoginPage && (
              <button
                onClick={() => {
                  toggleSidebar();
                  setMobileMenuOpen(false);
                }}
                className="p-2 text-gray-700 hover:text-gray-900 rounded-lg transition-all duration-300"
                aria-label="Toggle sidebar"
                style={{
                  background: 'linear-gradient(to right, rgba(249, 115, 22, 0.15), rgba(255, 255, 255, 0))'
                }}
              >
                {sidebarOpen ? <X className="w-5 h-5 md:w-6 md:h-6" /> : <Menu className="w-5 h-5 md:w-6 md:h-6" />}
              </button>
            )}

          {/* Logo */}
            <Link to="/" className="flex items-center gap-2 md:gap-3 group">
              <div className="w-10 h-10 bg-orange-500 text-white font-bold rounded-lg flex items-center justify-center text-base">
                BT
              </div>
            <div className="hidden sm:block">
                <div className="text-base md:text-lg font-bold">
                  <span className="text-orange-500">Bhara</span>
                  <span className="text-purple-700">tteh</span>
                </div>
                <div className="text-xs text-gray-600 font-normal">Deep-Tech AI Solutions</div>
              </div>
            </Link>
            </div>

          {/* Center Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-6 absolute left-1/2 transform -translate-x-1/2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium relative transition-all duration-300 ${
                    isActive 
                      ? 'text-gray-800' 
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-orange-500 rounded-full"></span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* SSO Login - Desktop */}
          <div className="hidden md:block">
            <Link
              to="/login"
              className="px-5 py-2 rounded-lg bg-gradient-to-r from-blue-500 via-blue-600 to-purple-600 text-white text-sm font-medium hover:from-blue-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300"
            >
              SSO Login
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t">
            <nav className="flex flex-col gap-2 mt-4">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-sm py-2 px-4 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold shadow-md'
                        : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 via-blue-600 to-purple-600 text-white text-sm font-semibold text-center mt-2 hover:from-blue-600 hover:via-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-xl"
              >
                SSO Login
              </Link>
            </nav>
          </div>
        )}

      </div>
    </header>
  );
}
