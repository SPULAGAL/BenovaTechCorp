import { ArrowUpRight, Boxes, Briefcase, Server, Users } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';
import { selectContactService } from '@/lib/contact-events';

const DOMAINS = [
	{
		icon: Boxes,
		tag: 'SUPPLY CHAIN & LOGISTICS',
		title: 'Order, Inventory & Partner Integrations',
		description: 'Keep order management, inventory operations, and external partner feeds synchronized through resilient REST/SOAP APIs and OIC.',
		capabilities: ['Oracle EBS Order Management & Inventory', 'REST, SOAP & SFTP partner exchanges', 'BI/XML Publisher & OAC operational reporting'],
		serviceOption: 'Enterprise Integration',
	},
	{
		icon: Users,
		tag: 'HRMS & FUSION WORKFORCE',
		title: 'HRMS, Payroll & Fusion HCM Cloud',
		description: 'Connect HR and payroll systems with Oracle EBS HRMS and Oracle Fusion Cloud using validated conversions, OTBI, and OIC.',
		capabilities: ['HRMS, iRecruitment & Talent suites', 'Third-party HR/payroll inbound interfaces', 'Fusion HCM OTBI, OAC & OIC orchestration'],
		serviceOption: 'Oracle Cloud Solutions',
	},
	{
		icon: Briefcase,
		tag: 'PROJECTS, FINANCE & MIGRATIONS',
		title: 'Upgrades, Accounting & Data Transformation',
		description: 'Execute smooth 11i-to-R12 upgrades, data conversions, and project accounting workflows with clean audit trails.',
		capabilities: ['Oracle Projects & Financials (GL/AP/AR/FA/PO)', 'RICEW development & high-volume conversions', 'Data migration, mapping & reconciliation'],
		serviceOption: 'Oracle E-Business Suite (EBS)',
	},
	{
		icon: Server,
		tag: 'DEVOPS & MANAGED OPERATIONS',
		title: 'Azure DevOps CI/CD & Managed AMS',
		description: 'Accelerate release quality with Git workflows, automated testing, and dependable EBS & Cloud production support.',
		capabilities: ['Azure DevOps CI/CD & release management', 'Test automation & version control governance', '24x5/AMS production support & tuning'],
		serviceOption: 'Managed Support & AMS',
	},
];

export function Domains() {
	return (
		<section id="domains" className="domains section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">02 / OPERATIONAL DOMAINS</span>
				<h2>Built for complex<br /><em>enterprise workflows.</em></h2>
				<p>Delivering reliable Oracle EBS, Fusion Cloud, OIC, OAC, and DevOps solutions across core business functions.</p>
			</ScrollReveal>

			<ScrollReveal delay={0.08} className="visual-exhibit">
				<figure className="exhibit-banner">
					<div className="exhibit-frame">
						<img
							src="/images/supply-chain-data.jpg"
							width={1408}
							height={768}
							loading="lazy"
							alt="Enterprise logistics and data integration pathways in dark slate and electric blue"
						/>
					</div>
					<figcaption className="exhibit-caption">
						<span className="eyebrow"><span className="status-dot is-live" /> ENTERPRISE WORKFLOW ALIGNMENT</span>
						<span>SUPPLY CHAIN · WORKFORCE · FINANCE · DEVOPS</span>
					</figcaption>
				</figure>
			</ScrollReveal>

			<div className="domains-grid">
				{DOMAINS.map((domain, index) => {
					const Icon = domain.icon;
					return (
						<ScrollReveal key={domain.tag} delay={index * 0.07} className="domain-card">
							<div className="domain-head">
								<span className="eyebrow">{domain.tag}</span>
								<Icon size={22} strokeWidth={1.4} aria-hidden="true" />
							</div>
							<h3>{domain.title}</h3>
							<p>{domain.description}</p>
							<ul>
								{domain.capabilities.map((cap) => (
									<li key={cap}>{cap}</li>
								))}
							</ul>
							<a
								href="#contact"
								className="engagement-link"
								onClick={() => selectContactService(domain.serviceOption)}
							>
								Discuss this domain <ArrowUpRight size={15} />
							</a>
						</ScrollReveal>
					);
				})}
			</div>
		</section>
	);
}
