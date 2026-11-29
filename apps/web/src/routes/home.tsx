import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { Hero, infrastructureImage } from '@/components/home/hero';
import { MetricsStrip } from '@/components/home/metrics-strip';
import { Expertise } from '@/components/home/expertise';
import { Domains } from '@/components/home/domains';
import { Engagements } from '@/components/home/engagements';
import { Approach } from '@/components/home/approach';
import { Faq } from '@/components/home/faq';
import { Contact } from '@/components/home/contact';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Benova Tech Corp | Oracle EBS, Fusion Cloud & AWS Consulting',
			description: '14+ years of hands-on Oracle EBS R12, Fusion Cloud (OTBI, OIC), RICEW, OAF/PLSQL, data conversions, and AWS integration consulting from Benova Tech Corp.',
			image: infrastructureImage,
			jsonLd: [
				{
					'@context': 'https://schema.org',
					'@type': 'WebSite',
					name: 'Benova Tech Corp',
					url: 'https://benovatechcorp.com',
				},
				{
					'@context': 'https://schema.org',
					'@type': 'Organization',
					name: 'Benova Tech Corp',
					url: 'https://benovatechcorp.com',
					email: 'info@benovatechcorp.com',
					description: 'Independent Oracle and cloud technology consulting.',
				},
			],
		},
	);
}

export default function HomePage() {
	return (
		<main id="main-content">
			<Hero />
			<MetricsStrip />
			<Expertise />
			<Domains />
			<Engagements />
			<Approach />
			<Faq />
			<Contact />
		</main>
	);
}
