import { Plus } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

const faqs = [
	{
		question: 'What Oracle technologies do you specialize in?',
		answer: 'Oracle EBS R12, Oracle Fusion Cloud, OIC, OAC, Oracle Workflow, OAF, XML Publisher, APIs, Interfaces, and Enterprise Integrations.',
	},
	{
		question: 'Do you provide application support services?',
		answer: 'Yes. We provide ongoing production support, application maintenance, issue resolution, monitoring, and enhancement services.',
	},
	{
		question: 'Can you help with Oracle Cloud migration?',
		answer: 'Yes. We assist organizations with Oracle Cloud adoption, integrations, migration planning, implementation, and post-go-live support.',
	},
	{
		question: 'Do you implement CI/CD and DevOps solutions?',
		answer: 'Yes. We help establish Azure DevOps environments, Git strategies, deployment automation, CI/CD pipelines, and release management processes.',
	},
];

export function Faq() {
	return (
		<section id="faq" className="faq section-rail">
			<ScrollReveal className="faq-intro">
				<span className="eyebrow">05 / COMMON QUESTIONS</span>
				<h2>Clear answers<br /><em>before we begin.</em></h2>
				<p>Answers to common questions about our Oracle EBS, Fusion Cloud, OIC, OAC, and Azure DevOps consulting services.</p>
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
