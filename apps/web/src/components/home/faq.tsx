import { Plus } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

const faqs = [
	{
		question: 'Which Oracle applications and modules do you specialize in?',
		answer: 'We bring 14+ years of hands-on Oracle technical consulting across Oracle EBS (11i and R12) and Oracle Fusion / HCM Cloud—covering HRMS, iRecruitment & Talent, Oracle Projects, Inventory, Order Management, Oracle Alerts, and System Administration, plus Financials integration touchpoints (GL, AP, AR, FA, PO).',
	},
	{
		question: 'What types of technical development and reporting do you deliver?',
		answer: 'We handle full RICEW / CEMLI delivery: PL/SQL packages and conversions, Inbound/Outbound Open Interfaces and APIs, OAF and ADF customizations, Oracle Workflow notifications, and BI/XML Publisher reports (including data templates, XML bursting, and multilingual layouts).',
	},
	{
		question: 'Can you integrate Oracle with third-party platforms or AWS?',
		answer: 'Yes. We build both Oracle Integration Cloud (OIC) outbound flows to ATP and third-party interfaces (such as automated Workday HR/payroll feeds into Oracle EBS), as well as AWS integrations using AWS Transfer Family (SFTP), S3, EC2, IAM policies, Node.js Lambda functions, and conversational interfaces.',
	},
	{
		question: 'Do you provide documentation, testing, and production support?',
		answer: 'Yes. Every deliverable includes technical and migration documentation (such as MD-70, MD-120, UTP, and installation guides), unit and UAT support, SQL/program performance tuning, and ongoing production support including Oracle SR coordination.',
	},
	{
		question: 'How quickly can we get started?',
		answer: 'After you submit an enquiry, we typically respond within one business day to schedule an introductory discovery call, review your requirements, and align on scope and next steps.',
	},
];

export function Faq() {
	return (
		<section id="faq" className="faq section-rail">
			<ScrollReveal className="faq-intro">
				<span className="eyebrow">05 / COMMON QUESTIONS</span>
				<h2>Clear answers<br /><em>before we begin.</em></h2>
				<p>Everything you need to know about working with Benova Tech Corp on your Oracle and cloud initiatives.</p>
			</ScrollReveal>
			<div className="faq-list">
				{faqs.map((item, index) => (
					<ScrollReveal key={item.question} delay={index * 0.05}>
						<details className="faq-item">
							<summary>
								<span>{item.question}</span>
								<Plus size={16} aria-hidden="true" />
							</summary>
							<p>{item.answer}</p>
						</details>
					</ScrollReveal>
				))}
			</div>
		</section>
	);
}
