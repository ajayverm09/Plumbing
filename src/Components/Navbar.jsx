import { Link, useLocation } from 'react-router-dom';
import { MdPhone, MdMenu, MdClose } from 'react-icons/md';
import { useEffect, useState } from 'react';
import GetInTouchForm from './GetInForm';

const navLinks = [
  { name: 'HOME', path: '/' },
  { name: 'ABOUT', path: '/about' },
  { name: 'BLOG', path: '/blog' },
  { name: 'CONTACT', path: '/contact' },
];

export default function Navbar() {
  const [opened, setOpened] = useState(false); // Form modal open state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); // Mobile menu state
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? 'bg-black shadow-md text-[#F5AA21]'
            : 'bg-black/20 text-white'
        }`}
      >
        <div
          className={`max-w-[1200px] mx-auto flex items-center justify-between px-4 sm:px-6 transition-all duration-300 ${
            scrolled ? 'h-14' : 'h-16 sm:h-20'
          }`}
        >
          {/* Logo */}
          <Link
            to="/"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }}
          >
            <div className="">
              <img
                src="https://kit.createbigsupply.com/renov/wp-content/uploads/sites/34/2025/03/Logo-5.png"
                alt="Logo"
                className={`object-contain transition-all duration-300 ${
                  scrolled ? 'w-24 h-10' : 'w-32 h-16'
                }`}
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-4 w-1/3 justify-center items-center text-sm font-medium">
            {navLinks.map((link, idx) => (
              <div key={link.name} className="flex items-center gap-2">
                <Link
                  to={link.path}
                  className={`hover:text-[#F5AA21] ${
                    pathname === link.path
                      ? 'text-[#F5AA21] underline'
                      : scrolled
                      ? 'text-[#F5AA21]'
                      : 'text-white'
                  }`}
                >
                  {link.name}
                </Link>
                {idx < navLinks.length - 1 && (
                  <span className={`${scrolled ? 'text-gray-400' : 'text-gray-200'}`}>
                    /
                  </span>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop Call & Button */}
          <div className="hidden md:flex w-1/3 items-center justify-end gap-6">
            <a href="tel:1234567890">
              <span className={`text-sm flex items-center gap-2 ${scrolled ? 'text-[#F5AA21]' : 'text-white'}`}>
                <MdPhone className="text-lg" />
                <span className={scrolled ? 'text-[#F5AA21]' : 'text-white'}>
                  800 555 284
                </span>
              </span>
            </a>
            <button
              onClick={() => setOpened(true)}
              className="bg-[#F5AA21] cursor-pointer hover:shadow-lg hover:scale-105 text-black px-4 py-2 rounded-md font-semibold text-sm transition"
            >
              BOOK SERVICE
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-sm">
            <div className="px-4 py-6 flex flex-col gap-6">
              {/* Mobile Navigation Links */}
              <nav className="flex flex-col gap-4 text-center">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-2 text-lg font-medium ${
                      pathname === link.path
                        ? 'text-[#F5AA21] underline'
                        : 'text-white hover:text-[#F5AA21]'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              {/* Mobile Call & Button */}
              <div className="flex flex-col items-center gap-4">
                <a href="tel:1234567890" className="flex items-center gap-2 text-white">
                  <MdPhone className="text-xl" />
                  <span className="text-lg">800 555 284</span>
                </a>
                <button
                  onClick={() => {
                    setOpened(true);
                    setMobileMenuOpen(false);
                  }}
                  className="bg-[#F5AA21] w-full max-w-xs hover:shadow-lg hover:scale-105 text-black px-6 py-3 rounded-md font-semibold text-base transition"
                >
                  BOOK SERVICE
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Modal for Get in Touch */}
      {opened && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-black text-white p-6 rounded-md shadow-lg w-full max-w-md relative border-2 border-[#F5AA21]">
            <button
              onClick={() => setOpened(false)}
              className="absolute top-2 right-2 text-[#F5AA21] hover:text-white text-xl font-bold"
            >
              ×
            </button>
            <GetInTouchForm />
          </div>
        </div>
      )}
    </>
  );
}