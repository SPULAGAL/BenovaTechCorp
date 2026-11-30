import { Plus } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

const faqs = [
	{
		question: 'What Oracle EBS and Oracle Cloud services do you provide?',
		answer: 'We provide end-to-end consulting across Oracle E-Business Suite (EBS R12 & 11i) and Oracle Fusion Cloud—covering Production Support & AMS, custom RICEW development, performance tuning, upgrades and migrations, Oracle Integration Cloud (OIC), Oracle Analytics Cloud (OAC), and managed cloud services.',
	},
	{
		question: 'How do you support DevOps and automation for enterprise teams?',
		answer: 'We implement Azure DevOps workflows tailored to your delivery teams, including CI/CD pipeline setup, Git version control integration, structured release management, and automated testing to speed up deployments and improve release reliability.',
	},
	{
		question: 'Can you integrate Oracle with third-party applications and external APIs?',
		answer: 'Yes. We design and build REST & SOAP integrations, custom APIs, Oracle Integration Cloud (OIC) flows, and validated data migration pipelines connecting Oracle EBS and Fusion Cloud with external HR, payroll, logistics, and SaaS platforms.',
	},
	{
		question: 'Do you provide documentation, testing, and ongoing AMS support?',
		answer: 'Yes. Every engagement includes clear technical and functional documentation (such as MD-70, MD-120, and UTP), unit and UAT validation, SQL/concurrent program tuning, and ongoing AMS production support including Oracle SR coordination.',
	},
	{
		question: 'How quickly can we get started?',
		answer: 'After you submit an enquiry, we typically respond within one business day to schedule an introductory discovery call, review your environment, and align on scope and next steps.',
	},
];

export function Faq() {
	return (
		<section id="faq" className="faq section-rail">
			<ScrollReveal className="faq-intro">
				<span className="eyebrow">05 / COMMON QUESTIONS</span>
				<h2>Clear answers<br /><em>before we begin.</em></h2>
				<p>Everything you need to know about working with Benova Tech Corp on your Oracle, Cloud, Integration, and DevOps initiatives.</p>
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
