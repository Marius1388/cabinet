import React from 'react';

const SERVICES = [
	{
		name: 'Endodonție',
		art: 'svc-endodontie',
		description: 'Tratamentul afecțiunilor din interiorul dintelui, adică tratamentele de canal.',
	},
	{
		name: 'Protetică dentară',
		art: 'svc-protetica',
		description:
			'Înlocuirea dinților lipsă sau reabilitarea orală complexă a arcadelor dentare: coroane, punți, proteze.',
	},
	{
		name: 'Profilaxie',
		art: 'svc-profilaxie',
		description:
			'Detartraj, periaj profesional, depistarea cariilor incipiente, sigilare și fluorizare, ca problemele să nu apară.',
	},
	{
		name: 'Albire dentară',
		art: 'svc-albire',
		description: 'Un procedeu prin care dinților îngălbeniți li se redă o culoare mai albă.',
	},
];

const Servicii = () => (
	<section id="servicii" className="sv-section">
		<div className="sv-container">
			<div className="sv-reveal" style={{ maxWidth: '40rem' }}>
				<p className="sv-kicker">Servicii</p>
				<h2 className="sv-title" style={{ marginTop: 12 }}>
					De la un control de rutină la o lucrare completă
				</h2>
				<p className="sv-lede" style={{ marginTop: 16 }}>
					Pentru implantologie lucrăm împreună cu clinici partenere.
				</p>
			</div>
			<div className="sv-services">
				{SERVICES.map((service) => (
					<article key={service.name} className="sv-service sv-reveal">
						<div className="sv-service-art">
							<img src={`/assets/layers/${service.art}.webp`} alt="" loading="lazy" />
						</div>
						<h3>{service.name}</h3>
						<p>{service.description}</p>
					</article>
				))}
			</div>
		</div>
	</section>
);

export default Servicii;
