import React from 'react';

const partners = [
	{ href: 'https://www.madr.ro/dezvoltare-rurala.html', src: '/assets/images/PNDR.jpg', alt: 'PNDR' },
	{ href: 'https://www.afir.ro/', src: '/assets/images/AFIR.jpg', alt: 'AFIR' },
	{ href: 'https://www.gov.ro/', src: '/assets/images/GUV.png', alt: 'Guvernul României' },
	{ href: 'https://european-union.europa.eu/index_en', src: '/assets/images/EU.png', alt: 'Uniunea Europeană' },
];

const Footer = () => (
	<footer className="sv-footer">
		<div className="sv-container sv-footer-row">
			<div className="sv-partners">
				{partners.map((p) => (
					<a key={p.alt} href={p.href} target="_blank" rel="noopener noreferrer">
						<img src={p.src} alt={p.alt} />
					</a>
				))}
			</div>
			<p>© {new Date().getFullYear()} SmileVillage · Cabinet stomatologic Dr. Roxana Dancea</p>
		</div>
	</footer>
);

export default Footer;
