import { ArrowUpRight, Cloud, Code2, Database, Network, Plus } from 'lucide-react';
import { services } from '@/data/services';
import { ScrollReveal } from '@/components/scroll-reveal';
import { selectContactService } from '@/lib/contact-events';

const icons = [Database, Cloud, Code2, Network];

const PLATFORM_STACK = [
	{
		group: 'ORACLE EBS & CORE',
		items: ['Oracle EBS R12 & 11i', 'Production Support & AMS', 'RICEW Customizations', 'OAF, ADF & Oracle Workflow', 'BI / XML Publisher & PL/SQL'],
	},
	{
		group: 'ORACLE CLOUD SOLUTIONS',
		items: ['Oracle Fusion Cloud', 'Oracle Integration Cloud (OIC)', 'Oracle Analytics Cloud (OAC)', 'HCM Cloud & OTBI', 'Managed Cloud Services'],
	},
	{
		group: 'DEVOPS & AUTOMATION',
		items: ['Azure DevOps', 'CI/CD Pipeline Setup', 'Git Version Control', 'Release Management', 'Test Automation'],
	},
	{
		group: 'ENTERPRISE INTEGRATION',
		items: ['REST & SOAP APIs', 'Third-Party Integrations', 'Data Migration & Mapping', 'AWS S3, Lambda & SFTP', 'Performance Tuning & SRs'],
	},
];

export function Expertise() {
	return (
		<section id="expertise" className="expertise section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">01 / OUR SERVICES</span>
				<h2>Where Oracle expertise<br /><em>meets cloud innovation.</em></h2>
				<p>We deliver end-to-end Oracle consulting—from EBS R12 support and RICEW development to Oracle Cloud, OIC, OAC, and Azure DevOps.</p>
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
						<span className="eyebrow"><span className="status-dot is-live" /> MAXIMIZING ENTERPRISE TECHNOLOGY VALUE</span>
						<span>ORACLE EBS · FUSION CLOUD · OIC · OAC · AZURE DEVOPS</span>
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
											Service capabilities <Plus size={16} aria-hidden="true" />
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
					<p>Core Oracle, cloud, integration, and DevOps technologies we deliver.</p>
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
