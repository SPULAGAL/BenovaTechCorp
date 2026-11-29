import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { ThemeSelector } from '@/components/theme-selector';
import { useScrollSpy } from '@/hooks/use-scroll-spy';

const SECTIONS = ['expertise', 'approach', 'contact'];

export function SiteHeader() {
 const [scrolled, setScrolled] = useState(false);
 const [menuOpen, setMenuOpen] = useState(false);
 const activeId = useScrollSpy(SECTIONS, 130);
 useEffect(() => {
  const onScroll = () => setScrolled(window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
 }, []);
 const closeMenu = () => setMenuOpen(false);
 return (
  <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
   <a className="brand-logo" href="/" aria-label="Benova Tech Corp home" onClick={closeMenu}><span className="logo-image" role="img" aria-label="Benova Tech Corp — Technology Solutions" /></a>
   <div className="header-actions">
    <nav className={`main-nav${menuOpen ? ' menu-open' : ''}`} aria-label="Main navigation">
     <details className={`nav-dropdown${activeId === 'expertise' ? ' is-active' : ''}`}>
      <summary>Services <ChevronDown size={14} /></summary>
      <div className="nav-panel">
       <span>OUR EXPERTISE</span>
       <a href="/#oracle" onClick={closeMenu}>Oracle Technologies</a>
       <a href="/#cloud" onClick={closeMenu}>Cloud Technologies</a>
       <a href="/#data-integration" onClick={closeMenu}>Data & Integration</a>
       <a href="/#programming-automation" onClick={closeMenu}>Programming & Automation</a>
       <a href="/#emerging-technologies" onClick={closeMenu}>Emerging Technologies</a>
       <a className="nav-panel-all" href="/#expertise" onClick={closeMenu}>Explore all services <ArrowUpRight size={15} /></a>
      </div>
     </details>
     <a href="/#approach" onClick={closeMenu} className={activeId === 'approach' ? 'is-active' : ''}>Who we are</a>
     <a href="/#contact" onClick={closeMenu} className={`nav-cta${activeId === 'contact' ? ' is-active' : ''}`}>Let’s talk <ArrowUpRight size={16} /></a>
    </nav>
    <ThemeSelector />
    <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
   </div>
  </header>
 );
}
