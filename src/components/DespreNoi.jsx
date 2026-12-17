import React from 'react';

const DespreNoi = () => (
	<section id="despre-noi" className="sv-section sv-section-alt">
		<div className="sv-container sv-about">
			<div className="sv-about-photo sv-reveal">
				<img src="/assets/images/cabinet/1.jpg" alt="Dr. Roxana Dancea lângă unitul dentar" loading="lazy" />
			</div>
			<div className="sv-reveal">
				<p className="sv-kicker">Despre noi</p>
				<h2 className="sv-title" style={{ marginTop: 12 }}>
					Un cabinet modern, în mijlocul comunei
				</h2>
				<p>
					Absolventă a Facultății de Medicină Dentară din cadrul Universității de Medicină și
					Farmacie „Victor Babeș” din Timișoara și cu o experiență de 10 ani în domeniu, dr.
					Roxana Dancea administrează Cabinetul Stomatologic Traian Vuia, din județul Timiș,
					înființat în anul 2023, cu ajutorul fondurilor europene din „Programul Național de
					Dezvoltare Rurală” (PNDR).
				</p>
				<p>
					Cabinetul asigură servicii de endodonție (tratamente de canal), protetică (lucrări
					dentare, proteze), estetică și implantologie (prin clinicile partenere) și se adresează
					atât pacienților din comuna Traian Vuia, cât și pacienților din Țara Făgetului sau
					orice altă zonă a țării.
				</p>
				<div className="sv-facts">
					<div>
						<b>10 ani</b>
						<span>de experiență în stomatologie</span>
					</div>
					<div>
						<b>UMF Timișoara</b>
						<span>„Victor Babeș”, Medicină Dentară</span>
					</div>
					<div>
						<b>2023</b>
						<span>cabinet nou, finanțat prin PNDR</span>
					</div>
				</div>
			</div>
		</div>
	</section>
);

export default DespreNoi;
