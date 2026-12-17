import React, { useEffect, useRef, useState } from 'react';
import ReCAPTCHA from 'react-google-recaptcha';
import { Check, Mail, X } from 'lucide-react';
import { getRecaptchaSiteKey } from '@/config/envConfig';
import { PHONE_HREF, PHONE_LABEL } from './schedule';

const ROMANIAN_PHONE = /^\+40[1-9]\d{8}$/;
const ROMANIAN_MOBILE = /^07[2-8]\d{7}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUEST_TIMEOUT_MS = 15000;

const normalizePhone = (value) => value.replace(/[\s().-]/g, '');
const isValidPhone = (value) => {
	const phone = normalizePhone(value);
	return ROMANIAN_PHONE.test(phone) || ROMANIAN_MOBILE.test(phone);
};

const EMPTY_FORM = { name: '', email: '', phone: '' };

function findProblem(form, captchaToken) {
	if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
		return { field: !form.name.trim() ? 'name' : !form.email.trim() ? 'email' : 'phone', message: 'Completează numele, emailul și telefonul.' };
	}
	if (!EMAIL.test(form.email.trim())) {
		return { field: 'email', message: 'Adresa de email nu pare corectă.' };
	}
	if (!isValidPhone(form.phone)) {
		return { field: 'phone', message: 'Numărul de telefon nu e valid. Folosește formatul 07xx xxx xxx.' };
	}
	if (!captchaToken) {
		return { field: null, message: 'Bifează „Nu sunt robot” înainte să trimiți.' };
	}
	return null;
}

const Formular = () => {
	const [open, setOpen] = useState(false);
	const [form, setForm] = useState(EMPTY_FORM);
	const [captchaToken, setCaptchaToken] = useState(null);
	const [problem, setProblem] = useState(null);
	const [sending, setSending] = useState(false);
	const [sent, setSent] = useState(false);
	const triggerRef = useRef(null);
	const firstFieldRef = useRef(null);
	const recaptchaRef = useRef(null);
	const recaptchaKey = getRecaptchaSiteKey();

	const dialogRef = useRef(null);

	const openDialog = () => {
		if (sent) {
			setSent(false);
			setForm(EMPTY_FORM);
		}
		setOpen(true);
	};

	const close = () => {
		setOpen(false);
		setProblem(null);
	};

	useEffect(() => {
		if (!open) return undefined;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		(firstFieldRef.current ?? dialogRef.current)?.focus();
		const closeOnEscape = (event) => {
			if (event.key === 'Escape') close();
		};
		document.addEventListener('keydown', closeOnEscape);
		return () => {
			document.body.style.overflow = previousOverflow;
			document.removeEventListener('keydown', closeOnEscape);
			triggerRef.current?.focus();
		};
	}, [open]);

	const update = (field) => (event) => {
		setForm((current) => ({ ...current, [field]: event.target.value }));
		if (problem?.field === field) setProblem(null);
	};

	const submit = async (event) => {
		event.preventDefault();
		const found = findProblem(form, captchaToken);
		setProblem(found);
		if (found) return;

		setSending(true);
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				cache: 'no-store',
				signal: controller.signal,
				body: JSON.stringify({
					name: form.name.trim(),
					email: form.email.trim(),
					phone: normalizePhone(form.phone),
					recaptchaValue: captchaToken,
				}),
			});
			if (!response.ok) throw new Error(`Contact API responded ${response.status}`);
			setSent(true);
		} catch (error) {
			console.error(error);
			setProblem({ field: null, message: `Mesajul nu a putut fi trimis. Încearcă din nou sau sună la ${PHONE_LABEL}.` });
		} finally {
			clearTimeout(timeout);
			setSending(false);
			recaptchaRef.current?.reset();
			setCaptchaToken(null);
		}
	};

	const fieldProps = (field) => ({
		value: form[field],
		onChange: update(field),
		'aria-invalid': problem?.field === field || undefined,
		'aria-describedby': problem?.field === field ? 'sv-form-problem' : undefined,
	});

	return (
		<>
			<button ref={triggerRef} type="button" className="sv-btn sv-btn-line" aria-haspopup="dialog" onClick={openDialog}>
				<Mail size={18} aria-hidden="true" /> Trimite un mesaj
			</button>

			{open && (
				<div className="sv-dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && close()}>
					<div ref={dialogRef} tabIndex={-1} className="sv-dialog" role="dialog" aria-modal="true" aria-labelledby="sv-dialog-title">
						<button type="button" className="sv-dialog-close" aria-label="Închide" onClick={close}>
							<X size={20} aria-hidden="true" />
						</button>

						{sent ? (
							<div className="sv-dialog-done" role="status">
								<span className="sv-dialog-check"><Check size={26} aria-hidden="true" /></span>
								<h2 id="sv-dialog-title" className="sv-dialog-title">Mulțumim, am primit datele.</h2>
								<p className="sv-dialog-lede">Te contactăm în cel mai scurt timp. Verifică și emailul pentru confirmare.</p>
								<button type="button" className="sv-btn sv-btn-solid sv-dialog-submit" onClick={close}>Închide</button>
							</div>
						) : (
							<>
								<p className="sv-kicker">Mesaj către cabinet</p>
								<h2 id="sv-dialog-title" className="sv-dialog-title">Lasă-ne datele tale</h2>
								<p className="sv-dialog-lede">Te contactăm noi pentru programare și primești un email de confirmare.</p>

								{recaptchaKey ? (
									<form className="sv-dialog-form" onSubmit={submit} noValidate>
										<label className="sv-field">
											<span>Nume</span>
											<input ref={firstFieldRef} type="text" name="name" autoComplete="name" {...fieldProps('name')} />
										</label>
										<label className="sv-field">
											<span>Email</span>
											<input type="email" name="email" autoComplete="email" inputMode="email" {...fieldProps('email')} />
										</label>
										<label className="sv-field">
											<span>Telefon</span>
											<input type="tel" name="phone" autoComplete="tel" inputMode="tel" placeholder="07xx xxx xxx" {...fieldProps('phone')} />
										</label>

										<div className="sv-dialog-captcha">
											<ReCAPTCHA
												ref={recaptchaRef}
												sitekey={recaptchaKey}
												hl="ro"
												onChange={(token) => {
													setCaptchaToken(token);
													if (token && problem && !problem.field) setProblem(null);
												}}
												onExpired={() => setCaptchaToken(null)}
											/>
										</div>

										<p id="sv-form-problem" className="sv-dialog-problem" role="alert">
											{problem?.message}
										</p>

										<button type="submit" className="sv-btn sv-btn-solid sv-dialog-submit" disabled={sending}>
											{sending ? 'Se trimite…' : 'Trimite datele'}
										</button>
									</form>
								) : (
									<p className="sv-dialog-problem" role="alert">
										Formularul nu e disponibil momentan. Sună-ne la <a href={PHONE_HREF}>{PHONE_LABEL}</a>.
									</p>
								)}
							</>
						)}
					</div>
				</div>
			)}
		</>
	);
};

export default Formular;
