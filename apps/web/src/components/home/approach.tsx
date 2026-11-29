import { ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from '@/components/scroll-reveal';

export function Approach() {
	return (
		<section id="approach" className="approach">
			<div className="approach-inner">
				<ScrollReveal>
					<span className="eyebrow">03 / OUR APPROACH</span>
					<h2>Understand first.<br />Build with purpose.</h2>
					<p>Good consulting starts with listening. We connect technical decisions to your business priorities, with clear communication and zero surprises at every step.</p>
					<a href="#contact" className="text-link">Let’s discuss your priorities <ArrowUpRight size={18} /></a>
				</ScrollReveal>
				<ScrollReveal delay={0.15}>
					<ol className="process">
						<li>
							<span>01</span>
							<div>
								<h3>Discover</h3>
								<p>Understand your current topology, bottlenecks, licensing constraints, and what measurable success looks like.</p>
							</div>
						</li>
						<li>
							<span>02</span>
							<div>
								<h3>Design &amp; deliver</h3>
								<p>Define a practical plan with clear milestones and rollback safety, then implement alongside your team.</p>
							</div>
						</li>
						<li>
							<span>03</span>
							<div>
								<h3>Support &amp; improve</h3>
								<p>Document every change, transfer practical knowledge, and keep improving reliability and efficiency.</p>
							</div>
						</li>
					</ol>
				</ScrollReveal>
			</div>
			<div className="cropped-word" aria-hidden="true">Foundations.</div>
		</section>
	);
}
