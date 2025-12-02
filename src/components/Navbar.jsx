import { useState, useEffect } from 'react';
import './Navbar.css';
import Logo from './Logo';
import Menu from './Menu';
import Contact from './Contact';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [barHidden, setBarHidden] = useState(false);
  const [menuHidden, setMenuHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Transparency logic
      setScrolled(currentScrollY > 50);

      // Bar Hide logic (slide up on scroll down, show on scroll up)
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setBarHidden(true);
      } else {
        setBarHidden(false);
      }
      lastScrollY = currentScrollY;

      // Menu Component Hide logic (hide specifically when reaching Services)
      // Assuming Services starts around 800px (Hero height)
      if (currentScrollY > 700) {
        setMenuHidden(true);
      } else {
        setMenuHidden(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = (state) => {
    setMenuOpen(state !== undefined ? state : !menuOpen);
  };

  return (
    <nav className={`global-navbar ${scrolled ? 'scrolled' : ''} ${barHidden ? 'hidden' : ''}`} role="navigation" aria-label="Global navbar">
      <div className="container">
        <Logo />
        <Menu isOpen={menuOpen} toggleMenu={toggleMenu} hidden={menuHidden} />
        <Contact />
      </div>
    </nav>
  );
};

export default Navbar;
