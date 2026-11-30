import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export const infrastructureImage = '/images/hero-infrastructure.png';

const CAPABILITY_PILLARS = [
	'ORACLE EBS R12',
	'ORACLE FUSION CLOUD',
	'OIC & OAC ANALYTICS',
	'AZURE DEVOPS & CI/CD',
];

export function Hero() {
	const reduce = useReducedMotion();

	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="hero-grid-bg" aria-hidden="true" />
			<div className="hero-topline">
				<span className="eyebrow">
					<span className="status-dot is-live" /> ORACLE &amp; CLOUD CONSULTING
				</span>
				<span className="eyebrow hero-ref">ORACLE EXPERTISE. CLOUD INNOVATION.</span>
			</div>
			<h1 id="hero-title">
				Complex Technology.
				<br />
				<em>Clear Direction.</em>
			</h1>
			<div className="hero-lower">
				<motion.div
					className="hero-copy"
					initial={reduce ? false : { opacity: 0, y: 18 }}
					animate={reduce ? undefined : { opacity: 1, y: 0 }}
					transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
				>
					<p>
						Delivering specialized consulting services across Oracle E-Business Suite (EBS), Oracle Fusion Cloud, Oracle Integration Cloud (OIC), Oracle Analytics Cloud (OAC), and Azure DevOps.
					</p>
					<p className="hero-subnote">
						We help organizations modernize systems, automate processes, streamline integrations, and provide reliable production support for mission-critical applications.
					</p>
					<div className="hero-actions">
						<a href="#contact" className="button button-mint">
							Start a Conversation <ArrowUpRight size={19} />
						</a>
						<a href="#expertise" className="explore-link hero-secondary-link">
							Explore Our Expertise <ArrowDown size={16} />
						</a>
					</div>
				</motion.div>
				<motion.figure
					className="infrastructure"
					initial={reduce ? false : { opacity: 0, y: 24, scale: 0.985 }}
					animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
					transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
				>
					<div className="exhibit-label">
						<span>01 / THE FOUNDATION</span>
						<span>EBS → CLOUD</span>
					</div>
					<div className="exhibit-frame">
						<img
							src={infrastructureImage}
							width={1344}
							height={768}
							alt="Server racks in a modern data center"
							fetchPriority="high"
						/>
					</div>
					<figcaption>
						<span className="status-dot is-live" /> Reliable at the core. Ready for what’s next.
					</figcaption>
					<span className="image-cross" aria-hidden="true">+</span>
				</motion.figure>
			</div>
			<motion.div
				className="hero-bottom"
				initial={reduce ? false : { opacity: 0 }}
				animate={reduce ? undefined : { opacity: 1 }}
				transition={{ duration: 0.6, delay: 0.2 }}
			>
				<div className="hero-pillars">
					{CAPABILITY_PILLARS.map((pillar) => (
						<span key={pillar}>{pillar}</span>
					))}
				</div>
				<span>ORACLE EXPERTISE · CLOUD INNOVATION · BUSINESS TRANSFORMATION</span>
			</motion.div>
		</section>
	);
}
