import { ArrowUp } from 'lucide-react';
import { services } from '@/data/services';
import { CONTACT_EMAIL } from '@/lib/contact-events';
import { mailtoHref } from '@/lib/contact-links';

export function SiteFooter() {
	return (
		<footer className="site-footer">
			<div className="footer-grid">
				<div className="footer-brand">
					<a className="brand-logo footer-logo" href="#top" aria-label="Benova Tech Corp home">
						<span className="logo-image" role="img" aria-label="Benova Tech Corp — Technology Solutions" />
					</a>
					<p>Your Trusted Oracle &amp; Cloud Transformation Partner. Delivering Oracle EBS, Fusion Cloud, Azure DevOps, OIC, and OAC solutions.</p>
					<a
						href={mailtoHref({ email: CONTACT_EMAIL, subject: 'Enquiry — Benova Tech Corp' })}
						className="footer-email"
					>
						{CONTACT_EMAIL}
					</a>
				</div>
				<div className="footer-col">
					<span className="eyebrow">EXPERTISE</span>
					<ul>
						{services.map((service) => (
							<li key={service.id}>
								<a href={`/#${service.id}`}>{service.title}</a>
							</li>
						))}
					</ul>
				</div>
				<div className="footer-col">
					<span className="eyebrow">COMPANY</span>
					<ul>
						<li><a href="/#domains">Operational domains</a></li>
						<li><a href="/#engagements">Engagement models</a></li>
						<li><a href="/#approach">Our approach</a></li>
						<li><a href="/#faq">Common questions</a></li>
						<li><a href="/#contact">Start a conversation</a></li>
					</ul>
				</div>
			</div>
			<div className="footer-bottom">
				<div>
					<span>© 2026 BENOVA TECH CORP. All rights reserved.</span>
					<p className="disclaimer">
						Independent IT consulting. Oracle and other technology names are trademarks of their respective owners.
					</p>
				</div>
				<a href="#top" className="back-to-top" aria-label="Back to top">
					Back to top <ArrowUp size={14} aria-hidden="true" />
				</a>
			</div>
		</footer>
	);
}
