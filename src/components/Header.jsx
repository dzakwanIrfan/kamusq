import { useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container-custom py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center">
          <a href="/" className="text-2xl font-bold text-primary">
            KamusQ<span className="text-secondary">.</span>
          </a>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="/" className="font-medium hover:text-primary transition-colors">
            Beranda
          </a>
          <a href="/kbbi" className="font-medium hover:text-primary transition-colors">
            Kamus KBBI
          </a>
          <a href="/indo-inggris" className="font-medium hover:text-primary transition-colors">
            Indo ↔ Inggris
          </a>
          <a href="/tentang" className="font-medium hover:text-primary transition-colors">
            Tentang
          </a>
          <a href="/kontak" className="font-medium hover:text-primary transition-colors">
            Kontak
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-dark focus:outline-none"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <HiX className="h-6 w-6" />
          ) : (
            <HiMenu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white py-4 px-6 shadow-inner animate-fade-in">
          <nav className="flex flex-col space-y-4">
            <a href="/" className="font-medium hover:text-primary transition-colors py-2">
              Beranda
            </a>
            <a href="/kbbi" className="font-medium hover:text-primary transition-colors py-2">
              Kamus KBBI
            </a>
            <a href="/indo-inggris" className="font-medium hover:text-primary transition-colors py-2">
              Indo ↔ Inggris
            </a>
            <a href="/tentang" className="font-medium hover:text-primary transition-colors py-2">
              Tentang
            </a>
            <a href="/kontak" className="font-medium hover:text-primary transition-colors py-2">
              Kontak
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;