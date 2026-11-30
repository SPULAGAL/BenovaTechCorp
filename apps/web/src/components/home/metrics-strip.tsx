import { ScrollReveal } from '@/components/scroll-reveal';

const HIGHLIGHTS = [
	{
		value: 'Oracle EBS & Cloud',
		label: 'Proven Enterprise Delivery',
		detail: 'EBS 11i, Release 12 & Fusion Cloud expertise',
	},
	{
		value: 'Full Lifecycle',
		label: 'MD-70 to Production Support',
		detail: 'Requirements, UTP, UAT & Oracle SR resolution',
	},
	{
		value: 'RICEW & OIC',
		label: 'Conversions, Interfaces & Extensions',
		detail: 'OAF, ADF, PL/SQL, BI Publisher & ATP flows',
	},
	{
		value: 'AWS & SFTP',
		label: 'Secure Cloud & Serverless Pipelines',
		detail: 'Transfer Family, S3, EC2, IAM & Lambda',
	},
];

export function MetricsStrip() {
	return (
		<section className="metrics-strip" aria-label="Core credentials">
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
