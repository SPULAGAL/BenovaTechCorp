import { Database, Cloud, Settings2, Code2, Sparkles, Plus } from 'lucide-react';
import { services } from '@/data/services';
import { ScrollReveal } from '@/components/scroll-reveal';

export function Expertise() {
	const icons = [Database, Cloud, Settings2, Code2, Sparkles];
	return (
		<section id="expertise" className="expertise section-rail">
			<ScrollReveal className="section-heading">
				<span className="eyebrow">01 / OUR EXPERTISE</span>
				<h2>The right expertise.<br /><em>Where it matters.</em></h2>
				<p>Focused consulting across the technologies that keep your business moving.</p>
			</ScrollReveal>
			<div className="service-list">
				{services.map((service, i) => {
					const Icon = icons[i];
					return (
						<ScrollReveal key={service.number} delay={i * 0.08}>
							<article id={['oracle', 'cloud', 'data-integration', 'programming-automation', 'emerging-technologies'][i]} className="service">
								<div className="service-number">{service.number}<Icon size={29} strokeWidth={1.3} /></div>
								<div>
									<h3>{service.title}</h3>
									<p>{service.description}</p>
									<div className="tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
									<details>
										<summary>How we can help <Plus size={16} /></summary>
										<p>{service.detail}</p>
									</details>
								</div>
							</article>
						</ScrollReveal>
					);
				})}
			</div>
		</section>
	);
}
