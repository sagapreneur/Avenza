import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, Heart, User, Calendar, Menu, X, ArrowUpRight, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const { savedPropertyIds, openScheduleModal } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHome = currentPath === '/';
  const isDashboard = currentPath.startsWith('/dashboard');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Properties', path: '/properties' },
    { label: 'Collections', path: '/collections' },
    { label: 'Agents', path: '/agents' },
    { label: 'Journal', path: '/journal' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' }
  ];

  // If in dashboard, render a specialized dashboard top header or hide public nav
  if (isDashboard) {
    return null;
  }

  const isTransparent = isHome && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isTransparent
            ? 'bg-transparent text-white py-6 border-b border-white/10'
            : 'bg-[#FAF9F5]/95 backdrop-blur-md text-[#18191B] py-4 border-b border-[#E0DDD2] shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => onNavigate('/')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-serif text-lg font-light tracking-wider transition-colors ${
              isTransparent ? 'bg-white text-[#18191B]' : 'bg-[#18191B] text-[#FAF9F5]'
            }`}>
              A
            </div>
            <div>
              <span className="font-serif text-2xl tracking-[0.25em] font-medium block leading-none">
                AVENZA
              </span>
              <span className={`text-[9px] tracking-[0.3em] uppercase block mt-0.5 transition-colors ${
                isTransparent ? 'text-white/70' : 'text-[#846847]'
              }`}>
                Private Residences
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const active = currentPath === link.path || currentPath.startsWith(link.path + '/');
              return (
                <button
                  key={link.path}
                  onClick={() => onNavigate(link.path)}
                  className={`text-xs font-medium tracking-widest uppercase transition-all duration-300 relative py-1 focus:outline-none ${
                    isTransparent
                      ? active
                        ? 'text-white font-semibold'
                        : 'text-white/80 hover:text-white'
                      : active
                        ? 'text-[#18191B] font-semibold'
                        : 'text-[#5B5D68] hover:text-[#18191B]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                        isTransparent ? 'bg-white' : 'bg-[#9C7E5A]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => onNavigate('/properties')}
              className={`p-2 rounded-full transition-colors ${
                isTransparent ? 'text-white/90 hover:text-white hover:bg-white/10' : 'text-[#4B4D54] hover:text-[#18191B] hover:bg-[#F4F2EB]'
              }`}
              title="Search Properties"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('/saved')}
              className={`p-2 rounded-full relative transition-colors ${
                isTransparent ? 'text-white/90 hover:text-white hover:bg-white/10' : 'text-[#4B4D54] hover:text-[#18191B] hover:bg-[#F4F2EB]'
              }`}
              title="Saved Properties"
              aria-label="Saved Properties"
            >
              <Heart className="w-4 h-4" />
              {savedPropertyIds.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#9C7E5A] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {savedPropertyIds.length}
                </span>
              )}
            </button>

            <button
              onClick={() => onNavigate('/account')}
              className={`p-2 rounded-full transition-colors ${
                isTransparent ? 'text-white/90 hover:text-white hover:bg-white/10' : 'text-[#4B4D54] hover:text-[#18191B] hover:bg-[#F4F2EB]'
              }`}
              title="Client Account"
              aria-label="Client Account"
            >
              <User className="w-4 h-4" />
            </button>

            {/* Agent Dashboard Link Switcher */}
            <button
              onClick={() => onNavigate('/dashboard')}
              className={`text-[11px] font-medium tracking-wider uppercase px-3 py-1.5 rounded-lg border transition-colors ${
                isTransparent
                  ? 'border-white/30 text-white/90 hover:bg-white/10'
                  : 'border-[#D0CCC0] text-[#5B5D68] hover:text-[#18191B] hover:bg-[#F4F2EB]'
              }`}
              title="Agent & Management Portal"
            >
              CRM Portal
            </button>

            {/* Primary CTA */}
            <button
              onClick={() => openScheduleModal()}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all shadow-sm flex items-center gap-2 ${
                isTransparent
                  ? 'bg-white text-[#18191B] hover:bg-white/90'
                  : 'bg-[#18191B] text-[#FAF9F5] hover:bg-[#2C2D30]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-[#9C7E5A]" />
              <span>Schedule Visit</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => onNavigate('/saved')}
              className={`p-2 rounded-full relative transition-colors ${
                isTransparent ? 'text-white' : 'text-[#18191B]'
              }`}
              aria-label="Saved properties"
            >
              <Heart className="w-5 h-5" />
              {savedPropertyIds.length > 0 && (
                <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#9C7E5A] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {savedPropertyIds.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors ${
                isTransparent ? 'text-white hover:bg-white/10' : 'text-[#18191B] hover:bg-[#F4F2EB]'
              }`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Sophisticated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-50 bg-[#18191B] text-[#FAF9F5] flex flex-col justify-between p-6 pt-24 overflow-y-auto"
          >
            <div className="flex items-center justify-between absolute top-6 left-6 right-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-white text-[#18191B] flex items-center justify-center font-serif text-lg font-medium">
                  A
                </div>
                <span className="font-serif text-xl tracking-[0.2em]">AVENZA</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#9B9DA8] hover:text-white bg-white/5 rounded-full"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6 my-auto">
              <div className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B79D7D]">
                Platform Navigation
              </div>
              <div className="flex flex-col space-y-4">
                {navLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => {
                      onNavigate(link.path);
                      setMobileMenuOpen(false);
                    }}
                    className="font-serif text-3xl text-left font-light tracking-wide text-[#FAF9F5] hover:text-[#B79D7D] transition-colors flex items-center justify-between group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 text-[#B79D7D] transition-opacity" />
                  </button>
                ))}
              </div>

              <div className="pt-6 border-t border-white/10 grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onNavigate('/saved');
                    setMobileMenuOpen(false);
                  }}
                  className="p-3.5 bg-white/5 hover:bg-white/10 rounded-xl text-left border border-white/10"
                >
                  <div className="text-xs text-[#A8ABB7]">Private Portfolio</div>
                  <div className="text-sm font-semibold text-white mt-0.5">Saved ({savedPropertyIds.length})</div>
                </button>

                <button
                  onClick={() => {
                    onNavigate('/account');
                    setMobileMenuOpen(false);
                  }}
                  className="p-3.5 bg-white/5 hover:bg-white/10 rounded-xl text-left border border-white/10"
                >
                  <div className="text-xs text-[#A8ABB7]">Client Area</div>
                  <div className="text-sm font-semibold text-white mt-0.5">Account & Visits</div>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openScheduleModal();
                }}
                className="w-full py-3.5 bg-[#B79D7D] text-[#18191B] text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-[#D4C5B3] transition-colors"
              >
                Schedule Private Visit
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('/dashboard');
                }}
                className="w-full py-3 bg-white/5 border border-white/10 text-[#A8ABB7] text-xs font-medium uppercase tracking-wider rounded-xl hover:text-white"
              >
                Access Agent / CRM Dashboard
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
