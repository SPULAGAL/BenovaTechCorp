import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { Hero, infrastructureImage } from '@/components/home/hero';
import { MetricsStrip } from '@/components/home/metrics-strip';
import { Expertise } from '@/components/home/expertise';
import { Engagements } from '@/components/home/engagements';
import { Domains } from '@/components/home/domains';
import { Approach } from '@/components/home/approach';
import { Faq } from '@/components/home/faq';
import { Contact } from '@/components/home/contact';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo(
		{ matches, location },
		{
			title: 'Benova Tech Corp | Oracle EBS, Fusion Cloud, OIC, OAC & Azure DevOps',
			description: 'Delivering specialized consulting across Oracle E-Business Suite (EBS), Oracle Fusion Cloud, Oracle Integration Cloud (OIC), Oracle Analytics Cloud (OAC), and Azure DevOps.',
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
					email: 'support@benovatechcorp.com',
					description: 'Enterprise Oracle EBS, Fusion Cloud, OIC, OAC, and Azure DevOps consulting.',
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
			<Engagements />
			<Domains />
			<Approach />
			<Faq />
			<Contact />
		</main>
	);
}
