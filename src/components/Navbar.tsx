import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;
  const isHomePage = location.pathname === '/';
  const isTransparent = !scrolled && isHomePage;

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isTransparent
          ? 'bg-transparent'
          : 'bg-deep-950/95 backdrop-blur-md shadow-lg shadow-black/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex flex-col items-center leading-none group">
            <span className={`text-[10px] tracking-[0.4em] font-light uppercase transition-colors duration-300 ${
              isTransparent ? 'text-gold-400/70' : 'text-gold-500'
            }`}>
              ✦ Institut ✦
            </span>
            <span
              className={`playfair text-2xl font-light tracking-[0.15em] transition-colors duration-300 ${
                isTransparent ? 'text-cream' : 'text-cream'
              } group-hover:text-gold-400`}
            >
              Zaïna
            </span>
          </Link>

          <div className="flex items-center space-x-10">
            {[
              { path: '/', label: 'Accueil' },
              { path: '/soins', label: 'Soins' },
              { path: '/reserver', label: 'Réserver' },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative text-xs font-light tracking-[0.25em] uppercase transition-all duration-300 group ${
                  isTransparent ? 'text-cream/80' : 'text-deep-200'
                } hover:text-gold-400`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-gold-500 transition-all duration-300 group-hover:w-full ${
                    isActive(item.path) ? 'w-full' : 'w-0'
                  }`}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
