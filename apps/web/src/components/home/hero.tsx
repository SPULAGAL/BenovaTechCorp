import { ArrowDown, ArrowUpRight } from 'lucide-react';

export const infrastructureImage = '/images/hero-infrastructure.png';

const CAPABILITY_PILLARS = [
	'ORACLE DATABASE & RAC',
	'OCI · AWS · AZURE',
	'DATA PIPELINES & AUTOMATION',
	'ADVISORY → MANAGED SUPPORT',
];

export function Hero() {
	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="hero-topline">
				<span className="eyebrow">
					<span className="status-dot" /> ORACLE &amp; CLOUD CONSULTING
				</span>
				<span className="eyebrow hero-ref">BUILT ON STRONG FOUNDATIONS</span>
			</div>
			<h1 id="hero-title">
				Complex technology.
				<br />
				<em>Clear direction.</em>
			</h1>
			<div className="hero-lower">
				<div className="hero-copy">
					<p>
						Make your Oracle and cloud environments work better, together. Practical, senior-level expertise for resilient databases, predictable migrations, and cleaner operations.
					</p>
					<a href="#contact" className="button button-mint">
						Start a conversation <ArrowUpRight size={19} />
					</a>
					<a href="#expertise" className="explore-link">
						Explore our expertise <ArrowDown size={16} />
					</a>
				</div>
				<figure className="infrastructure">
					<div className="exhibit-label">
						<span>01 / THE FOUNDATION</span>
						<span>ORACLE → CLOUD</span>
					</div>
					<img
						src={infrastructureImage}
						width={1344}
						height={768}
						alt="Server racks in a modern data center"
						fetchPriority="high"
					/>
					<figcaption>
						<span className="status-dot" /> Reliable at the core. Ready for what’s next.
					</figcaption>
					<span className="image-cross" aria-hidden="true">+</span>
				</figure>
			</div>
			<div className="hero-bottom">
				<div className="hero-pillars">
					{CAPABILITY_PILLARS.map((pillar) => (
						<span key={pillar}>{pillar}</span>
					))}
				</div>
				<span>STRATEGY / IMPLEMENTATION / SUPPORT</span>
			</div>
		</section>
	);
}
