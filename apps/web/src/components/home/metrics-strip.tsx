import { ScrollReveal } from '@/components/scroll-reveal';

const HIGHLIGHTS = [
	{
		value: 'Oracle EBS',
		label: 'Production Support & RICEW',
		detail: 'R12 AMS, tuning, upgrades & enhancements',
	},
	{
		value: 'Fusion Cloud',
		label: 'Implementations & Modernization',
		detail: 'End-to-end rollout & managed cloud services',
	},
	{
		value: 'OIC & OAC',
		label: 'Integration & Analytics Cloud',
		detail: 'REST/SOAP APIs, OTBI & enterprise insights',
	},
	{
		value: 'Azure DevOps',
		label: 'CI/CD & Release Automation',
		detail: 'Git workflows, pipelines & test automation',
	},
];

export function MetricsStrip() {
	return (
		<section className="metrics-strip" aria-label="Core capabilities">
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
