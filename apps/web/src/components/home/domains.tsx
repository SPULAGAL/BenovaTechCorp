import { ArrowUpRight, Boxes, Briefcase, Server, Users } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';
import { selectContactService } from '@/lib/contact-events';

const DOMAINS = [
	{
		icon: Boxes,
		tag: 'LOGISTICS & SUPPLY CHAIN',
		title: 'Order, Inventory & Partner Data Flows',
		description: 'Keep order management, inventory operations, and external partner feeds synchronized without manual bottlenecks.',
		capabilities: ['Oracle Order Management & Inventory', 'Automated order-status & SFTP feeds', 'XML Publisher & matrix reporting'],
		serviceOption: 'Data Migration & Interfaces',
	},
	{
		icon: Users,
		tag: 'ENTERPRISE HR & WORKFORCE',
		title: 'HRMS, Payroll & HCM Cloud Sync',
		description: 'Bridge legacy HR systems, Workday payroll feeds, Oracle EBS HRMS, and Oracle Fusion HCM Cloud accurately.',
		capabilities: ['HRMS, iRecruitment & Talent suites', 'Workday inbound employee/payroll interfaces', 'HCM Cloud OTBI & OIC-to-ATP loads'],
		serviceOption: 'Cloud & AWS Engineering',
	},
	{
		icon: Briefcase,
		tag: 'PROJECTS & FINANCE TOUCHPOINTS',
		title: 'Conversions, Accounting & Audit Readiness',
		description: 'Protect data integrity across multi-instance conversions, project accounting, and post-production audit trails.',
		capabilities: ['Oracle Projects & GL/AP/AR/FA/PO links', '11i-to-R12 & R12-to-Cloud conversions', 'Automated migration tracking & CSV audits'],
		serviceOption: 'Oracle EBS & Applications',
	},
	{
		icon: Server,
		tag: 'ENTERPRISE OPERATIONS & CLOUD',
		title: 'High-Reliability Support & Modernization',
		description: 'Stabilize production ERP workloads while extending core systems cleanly into AWS serverless and secure SFTP.',
		capabilities: ['OAF/ADF support & SQL performance tuning', 'AWS Transfer Family, S3, EC2 & Lambda', 'Oracle SR triage & root-cause fixes'],
		serviceOption: 'Ongoing IT support',
	},
];

export function Domains() {
	return (
		<section id="domains" className="domains section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">02 / OPERATIONAL DOMAINS</span>
				<h2>Built for complex<br /><em>enterprise workflows.</em></h2>
				<p>Domain-tested Oracle and cloud delivery across supply chain, workforce systems, project accounting, and core infrastructure.</p>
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
						<span>SUPPLY CHAIN · WORKFORCE · PROJECTS · CLOUD OPS</span>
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
