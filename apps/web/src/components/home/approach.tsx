import { ArrowUpRight, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

const GOVERNANCE_PILLARS = [
	'MD-70 & MD-120 Specs',
	'UTP & UAT Validation',
	'Git & CI/CD Governance',
	'Oracle SR Management',
];

export function Approach() {
	return (
		<section id="approach" className="approach">
			<div className="approach-inner">
				<ScrollReveal>
					<span className="eyebrow">04 / OUR APPROACH</span>
					<h2>Understand First.<br />Build with Purpose.</h2>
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
							<span>DISCOVER · DESIGN · DELIVER · SUPPORT</span>
						</figcaption>
					</figure>
				</ScrollReveal>
				<ScrollReveal delay={0.15}>
					<ol className="process">
						<li>
							<span>01</span>
							<div>
								<h3>Discover</h3>
								<p>Analyze business requirements, existing systems, integrations, and technical challenges.</p>
							</div>
						</li>
						<li>
							<span>02</span>
							<div>
								<h3>Design</h3>
								<p>Create scalable architecture, technical specifications, and implementation strategies.</p>
							</div>
						</li>
						<li>
							<span>03</span>
							<div>
								<h3>Deliver</h3>
								<p>Develop, test, deploy, and optimize solutions using industry best practices.</p>
							</div>
						</li>
						<li>
							<span>04</span>
							<div>
								<h3>Support</h3>
								<p>Provide ongoing maintenance, monitoring, enhancements, and production support.</p>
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
							<p>Every conversion, interface, and DevOps pipeline ships with testable validation, least-privilege access, and complete handover documentation.</p>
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
