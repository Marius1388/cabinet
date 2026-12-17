import React from 'react';
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api';
import Formular from '@components/Formular';
import { getGoogleMapsApiKey } from '@/config/envConfig';
import { PHONE_HREF, PHONE_LABEL, WEEK, formatHours } from './schedule';

const CENTER = { lat: 45.7974016, lng: 22.0669081 };

const Contact = () => {
	const { isLoaded, loadError } = useLoadScript({ googleMapsApiKey: getGoogleMapsApiKey() });

	return (
		<section id="contact" className="sv-section">
			<div className="sv-container sv-contact">
				<div className="sv-contact-card sv-reveal">
					<p className="sv-kicker">Program și contact</p>
					<h2 className="sv-title">Programările se fac la telefon</h2>
					<a href={PHONE_HREF} className="sv-contact-phone">
						{PHONE_LABEL}
					</a>
					<ul className="sv-contact-list">
						<li>
							<span className="label">Adresa</span>
							<span>Traian Vuia, DN 68A, nr. 31, județul Timiș</span>
						</li>
						{WEEK.filter((d) => d.hours).map((d) => (
							<li key={d.day}>
								<span className="label">{d.name[0].toUpperCase() + d.name.slice(1)}</span>
								<span>{formatHours(d.hours)}</span>
							</li>
						))}
					</ul>
					<div className="sv-contact-form">
						<span>Preferi să scrii?</span>
						<Formular />
					</div>
				</div>

				<div className="sv-map sv-reveal">
					{loadError && <p>Harta nu s-a putut încărca. Adresa: Traian Vuia, DN 68A, nr. 31.</p>}
					{!isLoaded && !loadError && <p>Se încarcă harta…</p>}
					{isLoaded && !loadError && (
						<GoogleMap
							mapContainerStyle={{ width: '100%', height: '100%', minHeight: 420 }}
							center={CENTER}
							zoom={14}
							options={{ zoomControl: true, mapTypeControl: false, streetViewControl: false, fullscreenControl: true }}>
							<Marker position={CENTER} />
						</GoogleMap>
					)}
				</div>
			</div>
		</section>
	);
};

export default Contact;
