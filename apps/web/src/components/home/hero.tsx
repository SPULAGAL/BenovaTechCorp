import { ArrowDown, ArrowUpRight } from 'lucide-react';

export const infrastructureImage = '/images/hero-infrastructure.png';

const CAPABILITY_PILLARS = [
	'ORACLE EBS R12 & FUSION CLOUD',
	'OAF · ADF · PL/SQL · BI PUBLISHER',
	'OIC · AWS LAMBDA · SFTP · S3',
	'CONVERSIONS · INTERFACES · SUPPORT',
];

export function Hero() {
	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="hero-topline">
				<span className="eyebrow">
					<span className="status-dot" /> 14+ YEARS OF ORACLE &amp; CLOUD EXPERTISE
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
						Practical Oracle Applications, Fusion Cloud integration, and AWS engineering backed by 14+ years of full-lifecycle consulting—from R12 upgrades and RICEW delivery to automation and production support.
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
				<span>DESIGN / DELIVERY / PRODUCTION SUPPORT</span>
			</div>
		</section>
	);
}
