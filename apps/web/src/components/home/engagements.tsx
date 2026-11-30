import { ArrowUpRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';
import { selectContactService } from '@/lib/contact-events';

const models = [
	{
		number: '01',
		icon: Compass,
		title: 'Consulting & Advisory',
		summary: 'Clear technical assessments, architecture roadmaps, and performance diagnostics before you build or migrate.',
		bestFor: 'EBS upgrades, Fusion Cloud readiness, OIC architecture & Azure DevOps strategy',
		points: [
			'System code review, MD-70 technical specs, and transformation roadmaps',
			'SQL/concurrent program tuning and integration bottlenecks assessment',
			'Git branching, CI/CD, and release governance blueprints',
		],
		serviceOption: 'Oracle E-Business Suite (EBS)',
	},
	{
		number: '02',
		icon: Layers,
		title: 'Implementation, Upgrades & Integration',
		summary: 'Full-lifecycle delivery for Fusion Cloud, OIC, OAC, RICEW customizations, APIs, and data migrations.',
		bestFor: 'Oracle Cloud rollouts, 11i-to-R12 upgrades, REST/SOAP APIs & DevOps setup',
		points: [
			'Oracle Fusion Cloud, OIC orchestration, and OAC analytics implementation',
			'REST/SOAP API development, third-party feeds, and validated data conversions',
			'Azure DevOps CI/CD pipelines, test automation, and UAT/cutover delivery',
		],
		serviceOption: 'Oracle Cloud Solutions',
	},
	{
		number: '03',
		icon: ShieldCheck,
		title: 'Production Support & Managed Services',
		summary: 'Dependable Application Management Services (AMS) and ongoing enhancements to keep critical systems running smoothly.',
		bestFor: 'Oracle EBS R12 AMS, managed cloud services & ongoing functional/technical updates',
		points: [
			'Production Support & AMS with rapid root-cause troubleshooting and SR handling',
			'Continuous technical & functional enhancements for EBS, OIC, and OAC',
			'Proactive monitoring, release management, and team knowledge transfer',
		],
		serviceOption: 'Managed Support & AMS',
	},
];

const PIPELINE_NODES = [
	{ label: '01 / CORE ERP', title: 'Oracle EBS R12 & RICEW' },
	{ label: '02 / INTEGRATE', title: 'OIC · REST & SOAP APIs' },
	{ label: '03 / AUTOMATE', title: 'Azure DevOps CI/CD' },
	{ label: '04 / CLOUD & INSIGHTS', title: 'Fusion Cloud & OAC' },
];

export function Engagements() {
	return (
		<section id="engagements" className="engagements section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">03 / HOW WE ENGAGE</span>
				<h2>Flexible support.<br /><em>Built around your team.</em></h2>
				<p>Engage Benova for targeted advisory, end-to-end cloud &amp; integration delivery, or ongoing AMS and managed services.</p>
			</ScrollReveal>

			<ScrollReveal delay={0.08} className="integration-showcase">
				<div className="integration-visual">
					<img
						src="/images/cloud-integration.jpg"
						width={1408}
						height={768}
						loading="lazy"
						alt="Connected cloud infrastructure nodes with glowing blue data pathways"
					/>
					<div className="integration-overlay">
						<span className="eyebrow"><span className="status-dot is-live" /> CONNECTED ORACLE, INTEGRATION &amp; DEVOPS FLOW</span>
						<div className="pipeline-track" aria-label="Oracle EBS to Fusion Cloud, OIC, Azure DevOps, and OAC architecture flow">
							{PIPELINE_NODES.map((node, idx) => (
								<div key={node.label} className="pipeline-step">
									<div className="pipeline-node">
										<span>{node.label}</span>
										<strong>{node.title}</strong>
									</div>
									{idx < PIPELINE_NODES.length - 1 && (
										<div className="pipeline-connector" aria-hidden="true">
											<span className="pipeline-pulse" style={{ animationDelay: `${idx * 0.45}s` }} />
										</div>
									)}
								</div>
							))}
						</div>
					</div>
				</div>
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
