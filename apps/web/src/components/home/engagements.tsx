import { ArrowUpRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';
import { selectContactService } from '@/lib/contact-events';

const models = [
	{
		number: '01',
		icon: Compass,
		title: 'Advisory & Architecture Reviews',
		summary: 'Targeted assessments before major database, licensing, or cloud decisions.',
		bestFor: 'Architecture second opinions, migration readiness, and performance audits',
		points: [
			'Deep-dive review of current topology, risks, and bottlenecks',
			'Actionable recommendations prioritized by impact and effort',
			'Clear executive summary and technical roadmap for your team',
		],
		serviceOption: 'Oracle Technologies',
	},
	{
		number: '02',
		icon: Layers,
		title: 'Project Delivery & Migrations',
		summary: 'Hands-on execution for upgrades, cloud migrations, and integration milestones.',
		bestFor: 'Oracle upgrades, OCI/cloud transitions, HA/DR builds, and automation',
		points: [
			'Structured cutover plans with dry runs and rollback checkpoints',
			'Co-delivery alongside your internal DBAs, developers, and ops leads',
			'Complete as-built documentation and operational runbooks',
		],
		serviceOption: 'Cloud Technologies',
	},
	{
		number: '03',
		icon: ShieldCheck,
		title: 'Ongoing Support & Optimization',
		summary: 'Dependable fractional expertise to keep critical environments healthy.',
		bestFor: 'Recurring tuning, patching cycles, capacity planning, and escalation backup',
		points: [
			'Scheduled health reviews, patch planning, and proactive tuning',
			'Fast senior escalation when production issues demand answers',
			'Continuous knowledge transfer so your internal team grows stronger',
		],
		serviceOption: 'Ongoing IT support',
	},
];

export function Engagements() {
	return (
		<section id="engagements" className="engagements section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">02 / HOW WE ENGAGE</span>
				<h2>Flexible support.<br /><em>Built around your team.</em></h2>
				<p>Engage Benova for a focused review, a critical migration, or ongoing technical guidance.</p>
			</ScrollReveal>
			<div className="engagement-grid">
				{models.map((model, index) => {
					const Icon = model.icon;
					return (
						<ScrollReveal key={model.number} delay={index * 0.08} className="engagement-card">
							<div className="engagement-top">
								<span className="eyebrow">{model.number} / MODEL</span>
								<Icon size={24} strokeWidth={1.4} />
							</div>
							<h3>{model.title}</h3>
							<p className="engagement-summary">{model.summary}</p>
							<p className="engagement-best"><strong>Best for:</strong> {model.bestFor}</p>
							<ul className="engagement-points">
								{model.points.map((point) => (
									<li key={point}>{point}</li>
								))}
							</ul>
							<a
								href="#contact"
								className="engagement-link"
								onClick={() => selectContactService(model.serviceOption)}
							>
								Inquire about this model <ArrowUpRight size={15} />
							</a>
						</ScrollReveal>
					);
				})}
			</div>
		</section>
	);
}
