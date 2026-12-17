import React, { useEffect, useRef, useState } from 'react';
import DespreNoi from '@components/DespreNoi';
import Servicii from '@components/Servicii';
import Galerie from '@components/Galerie';
import Contact from '@components/Contact';
import ScrollLink from '@components/ScrollLink';
import { ChevronUp } from 'lucide-react';
import { PHONE_HREF, PHONE_LABEL, WEEK, formatHours, practiceStatus } from '@components/schedule';

function useRevealOnScroll() {
	useEffect(() => {
		const elements = document.querySelectorAll('.sv-reveal');
		if (!('IntersectionObserver' in window)) {
			elements.forEach((el) => el.classList.add('appear'));
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					entry.target.classList.add('appear');
					observer.unobserve(entry.target);
				});
			},
			{ threshold: 0.12 },
		);
		elements.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, []);
}

function usePointerDepth() {
	const ref = useRef(null);
	useEffect(() => {
		const stage = ref.current;
		if (!stage) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (!window.matchMedia('(pointer: fine)').matches) return;
		let frame = 0;
		const onMove = (event) => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => {
				stage.style.setProperty('--px', (event.clientX / window.innerWidth - 0.5).toFixed(3));
				stage.style.setProperty('--py', (event.clientY / window.innerHeight - 0.5).toFixed(3));
			});
		};
		stage.addEventListener('pointermove', onMove);
		return () => {
			cancelAnimationFrame(frame);
			stage.removeEventListener('pointermove', onMove);
		};
	}, []);
	return ref;
}

function HoursCard() {
	const [status, setStatus] = useState(() => practiceStatus());
	useEffect(() => {
		const timer = setInterval(() => setStatus(practiceStatus()), 60000);
		return () => clearInterval(timer);
	}, []);

	return (
		<div className="sv-hours">
			<p className="sv-hours-status">
				<span className={`sv-hours-dot ${status.open ? 'is-open' : ''}`} aria-hidden="true" />
				{status.text}
			</p>
			<div className="sv-hours-days" aria-label="Programul cabinetului">
				{WEEK.map((d) => (
					<div
						key={d.day}
						className={`sv-day ${d.hours ? 'is-working' : ''} ${status.today === d.day ? 'is-today' : ''}`}>
						<b>{d.short}</b>
						{d.hours ? formatHours(d.hours) : 'închis'}
					</div>
				))}
			</div>
		</div>
	);
}

const Home = () => {
	const [showTop, setShowTop] = useState(false);
	const heroRef = usePointerDepth();
	useRevealOnScroll();

	useEffect(() => {
		const onScroll = () => setShowTop(window.scrollY > 600);
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<>
			<section className="sv-hero" ref={heroRef}>
				<div className="sv-container sv-hero-grid">
					<div>
						<p className="sv-kicker">Cabinet stomatologic · Traian Vuia, Timiș</p>
						<h1>
							Un zâmbet sănătos, <em>aproape de casă.</em>
						</h1>
						<p className="sv-lede">
							Dr. Roxana Dancea tratează pacienți din Traian Vuia și din toată Țara
							Făgetului: tratamente de canal, lucrări dentare, igienizare și albire,
							fără drum până la oraș.
						</p>
						<div className="sv-hero-ctas">
							<a href={PHONE_HREF} className="sv-btn sv-btn-solid">
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
									<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
								</svg>
								Sună: {PHONE_LABEL}
							</a>
							<ScrollLink href="#servicii" className="sv-btn sv-btn-line">
								Vezi serviciile
							</ScrollLink>
						</div>
						<HoursCard />
					</div>

					<div className="sv-portrait">
						<div className="sv-portrait-frame">
							<img src="/assets/images/cabinet/2.jpg" alt="Dr. Roxana Dancea în cabinetul stomatologic din Traian Vuia" />
						</div>
						<img className="sv-portrait-tooth" src="/assets/layers/tooth-hero.webp" alt="" />
						<p className="sv-portrait-badge">
							<b>Dr. Roxana Dancea</b>
							medic stomatolog
						</p>
					</div>
				</div>
			</section>

			<DespreNoi />
			<Servicii />
			<Galerie />
			<Contact />

			<button
				type="button"
				onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
				className={`scroll-indicator ${showTop ? 'visible' : ''}`}
				aria-label="Înapoi sus">
				<ChevronUp className="h-6 w-6" />
			</button>
		</>
	);
};

export default Home;
