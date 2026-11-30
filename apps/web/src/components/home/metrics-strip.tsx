import { ScrollReveal } from '@/components/scroll-reveal';

const HIGHLIGHTS = [
	{
		value: 'Oracle EBS R12',
		label: '& Oracle Fusion Cloud',
		detail: 'PL/SQL · OAF · ADF · Oracle Workflow · XML Publisher',
	},
	{
		value: 'Oracle Cloud',
		label: 'Integration & Analytics',
		detail: 'OIC · OAC · ATP · VBCS · REST APIs',
	},
	{
		value: 'DevOps',
		label: '& Release Automation',
		detail: 'Azure DevOps · Git · CI/CD · Automation',
	},
	{
		value: 'Managed Services',
		label: '& Production Support',
		detail: 'Enhancements · Integrations · Production Support',
	},
];

export function MetricsStrip() {
	return (
		<section className="metrics-strip" aria-label="Technology foundation">
			<div className="foundation-intro">
				<span className="eyebrow">THE FOUNDATION</span>
				<h2>Oracle Expertise. <em>Cloud Innovation.</em></h2>
				<p>
					We combine deep Oracle application knowledge with modern cloud technologies to help businesses accelerate digital transformation, improve operational efficiency, and unlock greater value from their technology investments.
				</p>
			</div>
			<div className="metrics-grid">
				{HIGHLIGHTS.map((item, idx) => (
					<ScrollReveal key={item.value} delay={idx * 0.06} className="metric-card">
						<strong>{item.value}</strong>
						<span>{item.label}</span>
						<small>{item.detail}</small>
					</ScrollReveal>
				))}
			</div>
		</section>
	);
}
