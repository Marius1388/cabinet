import React from 'react';

const PHOTOS = [
	{ n: 3, alt: 'Dr. Roxana Dancea cu un pacient în cabinet' },
	{ n: 4, alt: 'Tratament în curs, cu instrumentar steril' },
	{ n: 5, alt: 'Unitul dentar al cabinetului' },
	{ n: 6, alt: 'Sala de tratament, luminoasă și curată' },
	{ n: 1, alt: 'Dr. Roxana Dancea în cabinet' },
	{ n: 2, alt: 'Dr. Roxana Dancea în sala de tratament' },
];

const Galerie = () => (
	<section id="galerie" className="sv-section sv-section-alt">
		<div className="sv-container">
			<div className="sv-reveal">
				<p className="sv-kicker">Galerie</p>
				<h2 className="sv-title" style={{ marginTop: 12 }}>
					Cabinetul, așa cum îl găsiți
				</h2>
			</div>
			<div className="sv-gallery sv-reveal">
				{PHOTOS.map((photo) => (
					<a key={photo.n} href={`/assets/images/cabinet/${photo.n}.jpg`} target="_blank" rel="noopener">
						<img src={`/assets/images/cabinet/${photo.n}.jpg`} alt={photo.alt} loading="lazy" />
					</a>
				))}
			</div>
		</div>
	</section>
);

export default Galerie;
