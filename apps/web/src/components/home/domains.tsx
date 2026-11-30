import { Award, CheckCircle2, Handshake, Layers } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

const REASONS = [
	{
		icon: Award,
		tag: '01 / SPECIALIZATION',
		title: 'Deep Oracle Expertise',
		description: 'Proven experience across Oracle EBS, Oracle Cloud, integrations, reporting, and enterprise applications.',
	},
	{
		icon: CheckCircle2,
		tag: '02 / OUTCOMES',
		title: 'Practical Solutions',
		description: 'We focus on delivering business outcomes through scalable, maintainable, and cost-effective solutions.',
	},
	{
		icon: Layers,
		tag: '03 / LIFECYCLE',
		title: 'End-to-End Delivery',
		description: 'From design and development to testing, deployment, and production support, we manage the complete lifecycle.',
	},
	{
		icon: Handshake,
		tag: '04 / COLLABORATION',
		title: 'Reliable Partnerships',
		description: 'We work as an extension of your team, ensuring transparency, accountability, and long-term success.',
	},
];

export function Domains() {
	return (
		<section id="why-benova" className="domains section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">03 / WHY CHOOSE BENOVA</span>
				<h2>Why organizations<br /><em>choose Benova.</em></h2>
				<p>Senior Oracle and cloud specialists aligned to measurable reliability, clean delivery, and long-term value.</p>
			</ScrollReveal>

			<ScrollReveal delay={0.08} className="visual-exhibit">
				<figure className="exhibit-banner">
					<div className="exhibit-frame">
						<img
							src="/images/supply-chain-data.jpg"
							width={1408}
							height={768}
							loading="lazy"
							alt="Enterprise logistics and data integration pathways in dark slate and electric blue"
						/>
					</div>
					<figcaption className="exhibit-caption">
						<span className="eyebrow"><span className="status-dot is-live" /> ENTERPRISE WORKFLOW ALIGNMENT</span>
						<span>SUPPLY CHAIN · MANUFACTURING · HRMS · PROJECTS · PROCUREMENT · FINANCIALS</span>
					</figcaption>
				</figure>
			</ScrollReveal>

			<div className="domains-grid">
				{REASONS.map((item, index) => {
					const Icon = item.icon;
					return (
						<ScrollReveal key={item.tag} delay={index * 0.07} className="domain-card">
							<div className="domain-head">
								<span className="eyebrow">{item.tag}</span>
								<Icon size={22} strokeWidth={1.4} aria-hidden="true" />
							</div>
							<h3>{item.title}</h3>
							<p>{item.description}</p>
						</ScrollReveal>
					);
				})}
			</div>
		</section>
	);
}
