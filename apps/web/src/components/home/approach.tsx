import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

const GOVERNANCE_PILLARS = [
	'MD-70 & MD-120 Specs',
	'UTP & UAT Validation',
	'Least-Privilege SFTP & IAM',
	'Post-Migration Audit Trails',
];

export function Approach() {
	return (
		<section id="approach" className="approach">
			<div className="approach-inner">
				<ScrollReveal>
					<span className="eyebrow">04 / OUR APPROACH &amp; GOVERNANCE</span>
					<h2>Understand first.<br />Build with purpose.</h2>
					<p>Good consulting starts with listening. We connect technical decisions to your business priorities—delivering clean code, thorough documentation, and clear communication at every step.</p>
					<a href="#contact" className="text-link">Let’s discuss your priorities <ArrowUpRight size={18} /></a>
					<figure className="approach-visual">
						<div className="exhibit-frame">
							<img
								src="/images/engineering-collaboration.jpg"
								width={1408}
								height={768}
								loading="lazy"
								alt="Dark minimalist engineering studio displaying system topology diagrams"
							/>
						</div>
						<figcaption>
							<span>DELIVERY DISCIPLINE</span>
							<span>MD-70 · UTP · UAT · SR SUPPORT</span>
						</figcaption>
					</figure>
				</ScrollReveal>
				<ScrollReveal delay={0.15}>
					<ol className="process">
						<li>
							<span>01</span>
							<div>
								<h3>Discover &amp; define</h3>
								<p>Analyze existing code, data mappings, and business requirements to produce clear MD-70 technical designs and realistic cutover plans.</p>
							</div>
						</li>
						<li>
							<span>02</span>
							<div>
								<h3>Build, tune &amp; test</h3>
								<p>Develop and tune conversions, interfaces, OAF/XML components, and cloud integrations with thorough unit testing and UAT support.</p>
							</div>
						</li>
						<li>
							<span>03</span>
							<div>
								<h3>Support &amp; automate</h3>
								<p>Provide responsive production support, manage Oracle SRs, and automate post-migration tracking and operational workflows.</p>
							</div>
						</li>
					</ol>

					<div className="governance-card">
						<div className="governance-thumb">
							<img
								src="/images/governance-architecture.jpg"
								width={1408}
								height={768}
								loading="lazy"
								alt="Layered dark glass architecture representing quality and security governance"
							/>
						</div>
						<div className="governance-body">
							<span className="eyebrow">
								<ShieldCheck size={14} aria-hidden="true" /> QUALITY, SECURITY &amp; AUDIT ASSURANCE
							</span>
							<p>Every conversion, interface, and cloud pipeline ships with testable staging checks, encrypted key-based transport, and complete handover documentation.</p>
							<div className="governance-pills">
								{GOVERNANCE_PILLARS.map((item) => (
									<span key={item}>{item}</span>
								))}
							</div>
						</div>
					</div>
				</ScrollReveal>
			</div>
		</section>
	);
}
