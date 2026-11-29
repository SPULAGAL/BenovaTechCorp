import { ArrowUpRight, Compass, Layers, ShieldCheck } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';
import { selectContactService } from '@/lib/contact-events';

const models = [
	{
		number: '01',
		icon: Compass,
		title: 'Technical Design & Advisory',
		summary: 'Clear technical specifications, code reviews, and performance diagnostics before you build or upgrade.',
		bestFor: '11i-to-R12 assessments, HCM Cloud mappings, and SQL/program tuning',
		points: [
			'Code analysis, requirement mapping, and MD-70 technical documentation',
			'Performance bottleneck tuning and legacy FTP-to-SFTP security reviews',
			'Practical architecture guidance bridging Oracle EBS, Fusion, and AWS',
		],
		serviceOption: 'Oracle EBS & Applications',
	},
	{
		number: '02',
		icon: Layers,
		title: 'Upgrades, Conversions & Integrations',
		summary: 'End-to-end RICEW, OAF, OIC, and AWS engineering from build and UTP through UAT and cutover.',
		bestFor: 'Data conversions, Workday/third-party interfaces, OTBI, and AWS pipelines',
		points: [
			'PL/SQL validation packages, Open Interfaces, APIs, and SQL*Loader pipelines',
			'Custom OAF extensions, XML Publisher templates, and OIC-to-ATP integrations',
			'Complete unit testing, installation docs, and migration package delivery',
		],
		serviceOption: 'Data Migration & Interfaces',
	},
	{
		number: '03',
		icon: ShieldCheck,
		title: 'Production Support & Enhancements',
		summary: 'Reliable ongoing engineering to resolve defects, speed up programs, and strengthen operations.',
		bestFor: 'R12/OAF support, recurring enhancements, and Oracle SR management',
		points: [
			'Root-cause troubleshooting and Oracle Service Request (SR) follow-up',
			'Ongoing OAF, Workflow, and reporting enhancements for business teams',
			'Audit-ready migration automation and knowledge transfer for internal staff',
		],
		serviceOption: 'Ongoing IT support',
	},
];

const PIPELINE_NODES = [
	{ label: '01 / SOURCE', title: 'Oracle EBS R12 & Legacy' },
	{ label: '02 / TRANSFORM', title: 'PL/SQL · OIC · APIs' },
	{ label: '03 / CLOUD & TRANSFER', title: 'AWS Lambda · SFTP · S3' },
	{ label: '04 / OUTCOME', title: 'OTBI · ATP · Reporting' },
];

export function Engagements() {
	return (
		<section id="engagements" className="engagements section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">02 / HOW WE ENGAGE</span>
				<h2>Flexible support.<br /><em>Built around your team.</em></h2>
				<p>Engage Benova for focused technical design, full-cycle conversions and integrations, or ongoing production support.</p>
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
						<span className="eyebrow"><span className="status-dot is-live" /> CONNECTED ARCHITECTURE FLOW</span>
						<div className="pipeline-track" aria-label="Oracle to Cloud integration flow">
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
