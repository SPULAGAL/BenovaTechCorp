import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useFormSubmission } from '@/hooks/use-form-submission';
import { ScrollReveal } from '@/components/scroll-reveal';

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

export function Contact() {
	const form = useFormSubmission({ submit: submitEnquiry });
	return (
		<section id="contact" className="contact section-rail">
			<ScrollReveal>
				<span className="eyebrow">03 / LET’S CONNECT</span>
				<h2>Your next step,<br /><em>made clearer.</em></h2>
				<p>Tell us about your Oracle or cloud challenges. Let’s explore how we can help.</p>
				<span className="contact-note">A conversation first. A solution that fits.</span>
			</ScrollReveal>
			<ScrollReveal delay={0.12} className="contact-form-wrap">
				<form onSubmit={form.onSubmit} className="contact-form">
					<input {...form.honeypotProps} />
					<div className="field-row">
						<label>Your name<input name="name" required maxLength={150} placeholder="Full name" />{form.fieldErrors.name && <small>{form.fieldErrors.name}</small>}</label>
						<label>Work email<input name="email" type="email" required placeholder="you@company.com" />{form.fieldErrors.email && <small>{form.fieldErrors.email}</small>}</label>
					</div>
					<label>What do you need help with?<select name="service" required defaultValue=""><option value="" disabled>Select an area</option><option>Oracle technologies</option><option>Cloud transformation</option><option>Ongoing IT support</option><option>Something else</option></select>{form.fieldErrors.service && <small>{form.fieldErrors.service}</small>}</label>
					<label>A little about your project<textarea name="message" required minLength={10} maxLength={4000} rows={4} placeholder="Your environment, goals, or the challenge you’re facing…" />{form.fieldErrors.message && <small>{form.fieldErrors.message}</small>}</label>
					<p className="form-note">Your details are kept private and used only to respond to your enquiry.</p>
					<button className="button button-forest" disabled={form.isSubmitting}>{form.isSubmitting ? 'Sending…' : 'Send enquiry'}<ArrowUpRight size={18} /></button>
					<div aria-live="polite">{form.isSuccess && <p className="form-result"><CheckCircle2 size={18} /> Thank you. Your enquiry has been received.</p>}{form.isError && <p className="form-error">{form.errorStatus === 429 ? 'Too many attempts. Please wait a few minutes and try again.' : 'Your enquiry could not be sent. Please check your connection and try again.'}</p>}</div>
				</form>
			</ScrollReveal>
		</section>
	);
}
