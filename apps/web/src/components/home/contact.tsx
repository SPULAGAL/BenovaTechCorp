import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Clock, Copy, Mail } from 'lucide-react';
import { useFormSubmission } from '@/hooks/use-form-submission';
import { ScrollReveal } from '@/components/scroll-reveal';
import { CONTACT_EMAIL, CONTACT_SERVICE_OPTIONS, SELECT_SERVICE_EVENT } from '@/lib/contact-events';
import { mailtoHref } from '@/lib/contact-links';

class ContactSubmissionError extends Error {
	status: number;
	response: unknown;

	constructor(status: number, response: unknown) {
		super('Contact form submission failed');
		this.status = status;
		this.response = response;
	}
}

async function submitEnquiry(values: Record<string, FormDataEntryValue | FormDataEntryValue[]>) {
	const response = await fetch('/api/contact', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(values),
	});

	const payload = await response.json().catch(() => null);

	if (!response.ok) {
		throw new ContactSubmissionError(response.status, payload);
	}

	return payload;
}

const SERVICE_OPTIONS: readonly string[] = CONTACT_SERVICE_OPTIONS;

export function Contact() {
	const form = useFormSubmission({ submit: submitEnquiry });
	const [selectedService, setSelectedService] = useState('');
	const [copied, setCopied] = useState(false);

	useEffect(() => {
		const onSelectService = (event: Event) => {
			const detail = (event as CustomEvent<string>).detail;
			if (detail && SERVICE_OPTIONS.includes(detail)) {
				setSelectedService(detail);
			}
		};

		window.addEventListener(SELECT_SERVICE_EVENT, onSelectService);
		return () => window.removeEventListener(SELECT_SERVICE_EVENT, onSelectService);
	}, []);

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(CONTACT_EMAIL);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			// Clipboard API may be unavailable in restricted contexts.
		}
	}

	return (
		<section id="contact" className="contact section-rail">
			<ScrollReveal>
				<span className="eyebrow">06 / LET’S CONNECT</span>
				<h2>Transform Your Oracle<br /><em>and Cloud Journey.</em></h2>
				<p>Whether you’re looking to optimize Oracle EBS, implement Oracle Cloud solutions, modernize integrations, or establish DevOps practices, Benova Tech Corp is ready to help.</p>
				<span className="contact-note">Oracle Expertise. Cloud Innovation. Business Transformation.</span>

				<div className="contact-meta">
					<div className="contact-direct">
						<a
							href={mailtoHref({
								email: CONTACT_EMAIL,
								subject: 'Consulting enquiry — Benova Tech Corp',
							})}
							className="contact-email-link"
						>
							<Mail size={16} aria-hidden="true" />
							<span>{CONTACT_EMAIL}</span>
						</a>
						<button
							type="button"
							className="copy-email-btn"
							onClick={copyEmail}
							aria-label="Copy email address"
							title="Copy email address"
						>
							{copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
							<span>{copied ? 'Copied' : 'Copy'}</span>
						</button>
					</div>
					<p className="contact-sla">
						<Clock size={14} aria-hidden="true" />
						<span>Response Time: Within 1 Business Day</span>
					</p>
				</div>
			</ScrollReveal>

			<ScrollReveal delay={0.12} className="contact-form-wrap">
				<form onSubmit={form.onSubmit} className="contact-form">
					<input {...form.honeypotProps} />
					<div className="field-row">
						<label>
							Your name
							<input name="name" required maxLength={150} placeholder="Full name" />
							{form.fieldErrors.name && <small>{form.fieldErrors.name}</small>}
						</label>
						<label>
							Work email
							<input name="email" type="email" required placeholder="you@company.com" />
							{form.fieldErrors.email && <small>{form.fieldErrors.email}</small>}
						</label>
					</div>
					<label>
						What do you need help with?
						<select
							name="service"
							required
							value={selectedService}
							onChange={(event) => setSelectedService(event.target.value)}
						>
							<option value="" disabled>Select an area</option>
							{SERVICE_OPTIONS.map((option) => (
								<option key={option} value={option}>{option}</option>
							))}
						</select>
						{form.fieldErrors.service && <small>{form.fieldErrors.service}</small>}
					</label>
					<label>
						A little about your project
						<textarea
							name="message"
							required
							minLength={10}
							maxLength={4000}
							rows={4}
							placeholder="Your environment, goals, or the challenge you’re facing…"
						/>
						{form.fieldErrors.message && <small>{form.fieldErrors.message}</small>}
					</label>
					<p className="form-note">Your details are kept private and used only to respond to your enquiry.</p>
					<button className="button button-forest" disabled={form.isSubmitting}>
						{form.isSubmitting ? 'Sending…' : 'Send enquiry'}
						<ArrowUpRight size={18} />
					</button>
					<div aria-live="polite">
						{form.isSuccess && (
							<p className="form-result">
								<CheckCircle2 size={18} /> Thank you. Your enquiry has been received.
							</p>
						)}
						{form.isError && (
							<p className="form-error">
								{form.errorStatus === 429
									? 'Too many attempts. Please wait a few minutes and try again.'
									: 'Your enquiry could not be sent right now. Please try again or email us directly.'}
							</p>
						)}
					</div>
				</form>
			</ScrollReveal>
		</section>
	);
}
