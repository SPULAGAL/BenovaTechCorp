import { ArrowUpRight, Cloud, Code2, Database, Plus, Settings2, Sparkles } from 'lucide-react';
import { services } from '@/data/services';
import { ScrollReveal } from '@/components/scroll-reveal';
import { selectContactService } from '@/lib/contact-events';

const icons = [Database, Cloud, Settings2, Code2, Sparkles];

const PLATFORM_STACK = [
	{
		group: 'ORACLE APPLICATIONS',
		items: ['Oracle EBS R12 / 11i', 'HRMS & iRecruitment', 'Oracle Projects', 'Order Management & Inventory', 'Oracle Alerts & SysAdmin'],
	},
	{
		group: 'EXTENSIONS & REPORTING',
		items: ['OAF & ADF', 'Oracle Workflow', 'BI / XML Publisher', 'XML Bursting', 'HCM Cloud OTBI'],
	},
	{
		group: 'CLOUD & INTEGRATION',
		items: ['OIC & ATP', 'AWS Transfer Family (SFTP)', 'AWS Lambda & S3', 'EC2 & IAM Policies', 'Workday & Open APIs'],
	},
	{
		group: 'CODE & GOVERNANCE',
		items: ['SQL & PL/SQL', 'SQL*Loader', 'Core Java & Node.js', 'Unix Shell Scripting', 'MD-70 / UTP / Oracle SRs'],
	},
];

export function Expertise() {
	return (
		<section id="expertise" className="expertise section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">01 / OUR EXPERTISE</span>
				<h2>The right expertise.<br /><em>Where it matters.</em></h2>
				<p>Focused consulting across the databases, cloud platforms, and automation that keep your business moving.</p>
			</ScrollReveal>

			<ScrollReveal delay={0.08} className="visual-exhibit">
				<figure className="exhibit-banner">
					<div className="exhibit-frame">
						<img
							src="/images/oracle-architecture.jpg"
							width={1408}
							height={768}
							loading="lazy"
							alt="Enterprise Oracle server infrastructure with blue optical pathways"
						/>
					</div>
					<figcaption className="exhibit-caption">
						<span className="eyebrow"><span className="status-dot is-live" /> ENTERPRISE ORACLE &amp; CLOUD FOUNDATION</span>
						<span>EBS R12 · FUSION CLOUD · OAF · PL/SQL · AWS</span>
					</figcaption>
				</figure>
			</ScrollReveal>

			<div className="service-list">
				{services.map((service, i) => {
					const Icon = icons[i];
					return (
						<ScrollReveal key={service.number} delay={i * 0.07}>
							<article id={service.id} className="service">
								<div className="service-number">
									{service.number}
									<Icon size={29} strokeWidth={1.3} aria-hidden="true" />
								</div>
								<div>
									<h3>{service.title}</h3>
									<p>{service.description}</p>
									<div className="tags">
										{service.tags.map((tag) => (
											<span key={tag}>{tag}</span>
										))}
									</div>
									<details>
										<summary>
											How we can help <Plus size={16} aria-hidden="true" />
										</summary>
										<div className="service-detail">
											<p>{service.detail}</p>
											<ul>
												{service.deliverables.map((item) => (
													<li key={item}>{item}</li>
												))}
											</ul>
											<a
												href="#contact"
												className="service-cta"
												onClick={() => selectContactService(service.optionValue)}
											>
												Discuss {service.title} <ArrowUpRight size={15} />
											</a>
										</div>
									</details>
								</div>
							</article>
						</ScrollReveal>
					);
				})}
			</div>

			<ScrollReveal delay={0.08} className="stack-matrix">
				<div className="stack-header">
					<span className="eyebrow">PLATFORMS &amp; TECHNICAL ECOSYSTEM</span>
					<p>Core technologies, frameworks, and cloud services supported across engagements.</p>
				</div>
				<div className="stack-grid">
					{PLATFORM_STACK.map((col) => (
						<div key={col.group} className="stack-col">
							<span className="eyebrow">{col.group}</span>
							<ul>
								{col.items.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					))}
				</div>
			</ScrollReveal>
		</section>
	);
}
