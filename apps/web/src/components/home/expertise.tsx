import { ArrowUpRight, BarChart3, Cloud, Database, GitBranch, Network, Plus } from 'lucide-react';
import { services } from '@/data/services';
import { ScrollReveal } from '@/components/scroll-reveal';
import { selectContactService } from '@/lib/contact-events';

const icons = [Database, Cloud, BarChart3, GitBranch, Network];

const PLATFORM_STACK = [
	{
		group: 'ORACLE EBS & FUSION CLOUD',
		items: ['Oracle EBS R12', 'Oracle Fusion Cloud', 'PL/SQL & SQL', 'OAF & ADF', 'Oracle Workflow & XML Publisher'],
	},
	{
		group: 'ORACLE CLOUD PLATFORMS',
		items: ['Oracle Fusion Cloud', 'PaaS Services & VBCS', 'Oracle Integration Cloud (OIC)', 'Oracle Analytics Cloud (OAC)', 'Oracle ATP & REST/SOAP Services'],
	},
	{
		group: 'DEVOPS & AUTOMATION',
		items: ['Azure DevOps', 'Git Repositories', 'CI/CD Pipelines', 'Build & Release Automation', 'Agile & Test Automation'],
	},
	{
		group: 'SUPPORT & INTEGRATIONS',
		items: ['Production Support & AMS', 'Enhancements & Tuning', 'Data Conversions & ETL', 'Third-Party Integrations', 'Oracle SR Management'],
	},
];

export function Expertise() {
	return (
		<section id="expertise" className="expertise section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">01 / OUR EXPERTISE</span>
				<h2>Focused capabilities.<br /><em>Built for enterprise scale.</em></h2>
				<p>End-to-end Oracle EBS, Fusion Cloud, OIC, OAC, Azure DevOps, and integration services tailored to your environment.</p>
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
						<span>EBS R12 · FUSION CLOUD · OIC · OAC · AZURE DEVOPS</span>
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
									<span className="service-subtitle">{service.subtitle}</span>
									<p>{service.description}</p>
									<div className="tags">
										{service.tags.map((tag) => (
											<span key={tag}>{tag}</span>
										))}
									</div>
									<details>
										<summary>
											How we help <Plus size={16} aria-hidden="true" />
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
					<p>Core Oracle, cloud, DevOps, and integration technologies we deliver.</p>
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
