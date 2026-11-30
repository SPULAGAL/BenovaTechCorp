import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { ThemeSelector } from '@/components/theme-selector';
import { ScrollProgress } from '@/components/scroll-progress';
import { useScrollSpy } from '@/hooks/use-scroll-spy';
import { services } from '@/data/services';

const SECTIONS = ['expertise', 'engagements', 'why-benova', 'approach', 'faq', 'contact'];

export function SiteHeader() {
	const [scrolled, setScrolled] = useState(false);
	const [menuOpen, setMenuOpen] = useState(false);
	const activeId = useScrollSpy(SECTIONS, 130);
	const dropdownRef = useRef<HTMLDetailsElement>(null);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 20);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	useEffect(() => {
		const handlePointerDown = (event: MouseEvent) => {
			if (dropdownRef.current?.open && !dropdownRef.current.contains(event.target as Node)) {
				dropdownRef.current.open = false;
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				if (dropdownRef.current?.open) {
					dropdownRef.current.open = false;
				}
				setMenuOpen(false);
			}
		};

		document.addEventListener('mousedown', handlePointerDown);
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('mousedown', handlePointerDown);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, []);

	const closeMenus = () => {
		setMenuOpen(false);
		if (dropdownRef.current) {
			dropdownRef.current.open = false;
		}
	};

	return (
		<header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
			<a className="brand-logo" href="/" aria-label="Benova Tech Corp home" onClick={closeMenus}>
				<span className="logo-image" role="img" aria-label="Benova Tech Corp — Technology Solutions" />
			</a>
			<div className="header-actions">
				<nav className={`main-nav${menuOpen ? ' menu-open' : ''}`} aria-label="Main navigation">
					<details ref={dropdownRef} className={`nav-dropdown${activeId === 'expertise' ? ' is-active' : ''}`}>
						<summary>Services <ChevronDown size={14} /></summary>
						<div className="nav-panel">
							<span>OUR EXPERTISE</span>
							{services.map((service) => (
								<a key={service.id} href={`/#${service.id}`} onClick={closeMenus}>
									{service.title}
								</a>
							))}
							<a className="nav-panel-all" href="/#expertise" onClick={closeMenus}>
								Explore all services <ArrowUpRight size={15} />
							</a>
						</div>
					</details>
					<a href="/#engagements" onClick={closeMenus} className={activeId === 'engagements' ? 'is-active' : ''}>
						Engagements
					</a>
					<a href="/#why-benova" onClick={closeMenus} className={activeId === 'why-benova' ? 'is-active' : ''}>
						Why Benova
					</a>
					<a href="/#approach" onClick={closeMenus} className={activeId === 'approach' ? 'is-active' : ''}>
						Approach
					</a>
					<a href="/#faq" onClick={closeMenus} className={activeId === 'faq' ? 'is-active' : ''}>
						FAQ
					</a>
					<a href="/#contact" onClick={closeMenus} className={`nav-cta${activeId === 'contact' ? ' is-active' : ''}`}>
						Let’s talk <ArrowUpRight size={16} />
					</a>
				</nav>
				<ThemeSelector />
				<button
					className="mobile-menu-toggle"
					type="button"
					aria-label={menuOpen ? 'Close menu' : 'Open menu'}
					aria-expanded={menuOpen}
					onClick={() => setMenuOpen(!menuOpen)}
				>
					{menuOpen ? <X size={22} /> : <Menu size={22} />}
				</button>
			</div>
			<ScrollProgress />
		</header>
	);
}
