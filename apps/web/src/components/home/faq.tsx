import { Plus } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

const faqs = [
	{
		question: 'Which Oracle versions and cloud platforms do you work with?',
		answer: 'We support Oracle Database from 11g and 12c through 19c and 23ai—including RAC, Data Guard, GoldenGate, and RMAN—as well as Oracle Cloud Infrastructure (OCI), AWS, Azure, and hybrid on-premises environments.',
	},
	{
		question: 'Can you work alongside our internal IT or DBA team?',
		answer: 'Yes. Most engagements are collaborative: we partner directly with your internal DBAs, cloud engineers, and application leads, sharing runbooks and architecture rationale throughout.',
	},
	{
		question: 'Do you handle both one-time assessments and ongoing support?',
		answer: 'Yes. You can start with a fixed-scope performance or architecture review, bring us in to deliver a migration or upgrade project, or retain us for ongoing advisory and operational support.',
	},
	{
		question: 'How quickly can we get started?',
		answer: 'After you submit an enquiry, we typically respond within one business day to schedule an introductory discovery call, align on scope, and propose next steps.',
	},
	{
		question: 'How do you handle security and access to production systems?',
		answer: 'We follow least-privilege access practices, work comfortably inside your VPN/bastion controls, and execute under mutual NDA with clear audit trails.',
	},
];

export function Faq() {
	return (
		<section id="faq" className="faq section-rail">
			<ScrollReveal className="faq-intro">
				<span className="eyebrow">04 / COMMON QUESTIONS</span>
				<h2>Clear answers<br /><em>before we begin.</em></h2>
				<p>Everything you need to know about working with Benova Tech Corp on your database and cloud initiatives.</p>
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
