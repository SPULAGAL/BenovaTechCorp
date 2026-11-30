import { ArrowUpRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';
import { selectContactService } from '@/lib/contact-events';

const models = [
	{
		number: '01',
		icon: Compass,
		title: 'Technical Consulting & Advisory',
		summary: 'Expert architectural guidance and technical assessments before you commit to major changes or migrations.',
		bestFor: 'Strategic architecture reviews, tuning, and cloud readiness planning',
		points: [
			'Architecture Reviews & Technical Assessments',
			'Solution Design & Cloud Readiness',
			'Performance Tuning across EBS, SQL & integrations',
		],
		serviceOption: 'Oracle E-Business Suite (EBS)',
	},
	{
		number: '02',
		icon: Layers,
		title: 'Implementation & Project Delivery',
		summary: 'Structured full-lifecycle project execution across Oracle Cloud, OIC, OAC, EBS, and Azure DevOps.',
		bestFor: 'Cloud rollouts, integration programs, data migrations & CI/CD setup',
		points: [
			'Oracle Cloud Projects & OIC Integrations',
			'EBS Enhancements & Data Migration Projects',
			'Azure DevOps Implementation & release automation',
		],
		serviceOption: 'Oracle Fusion Cloud & OIC',
	},
	{
		number: '03',
		icon: ShieldCheck,
		title: 'Managed Services & Production Support',
		summary: 'Dependable daily support operations, proactive monitoring, and continuous improvements for mission-critical systems.',
		bestFor: 'Ongoing production stability, incident resolution & Oracle SR handling',
		points: [
			'Daily Support Operations & Incident Resolution',
			'Oracle SR Management & root-cause fixes',
			'Continuous Improvements & Application Monitoring',
		],
		serviceOption: 'Managed Services & Production Support',
	},
];

const PIPELINE_NODES = [
	{ label: '01 / CORE APPLICATIONS', title: 'Oracle EBS R12 & Custom Solutions' },
	{ label: '02 / INTEGRATION LAYER', title: 'OIC • REST APIs • SOAP Services' },
	{ label: '03 / CLOUD PLATFORMS', title: 'Oracle Fusion Cloud • PaaS Services' },
	{ label: '04 / ANALYTICS & REPORTING', title: 'Oracle Analytics Cloud (OAC)' },
];

export function Engagements() {
	return (
		<section id="engagements" className="engagements section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">02 / HOW WE ENGAGE</span>
				<h2>Flexible engagement models.<br /><em>Aligned with your goals.</em></h2>
				<p>Choose the engagement model that best aligns with your business objectives and resource requirements.</p>
			</ScrollReveal>

			<ScrollReveal delay={0.08} className="integration-showcase">
				<div className="integration-visual">
					<img
						src="/images/oracle-architecture-flow.jpg"
						width={1408}
						height={768}
						loading="lazy"
						alt="Four-stage Oracle architecture flow connecting core applications, integration layer, cloud platforms, and analytics"
					/>
					<div className="integration-overlay">
						<span className="eyebrow"><span className="status-dot is-live" /> CONNECTED ORACLE ARCHITECTURE FLOW</span>
						<div className="pipeline-track" aria-label="Oracle EBS R12 to OIC integration layer, Oracle Fusion Cloud and PaaS, and Oracle Analytics Cloud flow">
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
