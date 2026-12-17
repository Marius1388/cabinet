import React, { useState, useEffect } from 'react';
import ScrollLink from './ScrollLink';
import { PHONE_HREF } from './schedule';

const LINKS = [
	{ href: '#despre-noi', label: 'Despre noi' },
	{ href: '#servicii', label: 'Servicii' },
	{ href: '#galerie', label: 'Galerie' },
	{ href: '#contact', label: 'Program și contact' },
];

const Nav = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	useEffect(() => {
		const onScroll = () => setIsScrolled(window.scrollY > 8);
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	const closeMenu = () => setIsMenuOpen(false);

	return (
		<nav className={`sv-nav ${isScrolled ? 'is-scrolled' : ''}`} aria-label="Navigare principală">
			<div className="sv-container sv-nav-row">
				<ScrollLink href="#top" className="sv-brand" onClick={closeMenu} aria-label="SmileVillage, începutul paginii">
					<b>SmileVillage</b>
					<span>Dr. Roxana Dancea · Traian Vuia</span>
				</ScrollLink>

				<div className="sv-links">
					{LINKS.slice(0, 3).map((link) => (
						<ScrollLink key={link.href} href={link.href}>
							{link.label}
						</ScrollLink>
					))}
					<ScrollLink href="#contact">Program</ScrollLink>
					<a href={PHONE_HREF} className="sv-btn sv-btn-solid">
						Sună pentru programare
					</a>
				</div>

				<button
					type="button"
					className="sv-menu-toggle"
					onClick={() => setIsMenuOpen((open) => !open)}
					aria-controls="sv-mobile-menu"
					aria-expanded={isMenuOpen}
					aria-label={isMenuOpen ? 'Închide meniul' : 'Deschide meniul'}>
					<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
						{isMenuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
					</svg>
				</button>
			</div>

			<div id="sv-mobile-menu" className={`sv-mobile-menu ${isMenuOpen ? 'is-open' : ''}`}>
				{LINKS.map((link) => (
					<ScrollLink key={link.href} href={link.href} onClick={closeMenu}>
						{link.label}
					</ScrollLink>
				))}
				<a href={PHONE_HREF} className="sv-btn sv-btn-solid" onClick={closeMenu}>
					Sună: 0720 894 803
				</a>
			</div>
		</nav>
	);
};

export default Nav;
