export const CONTACT_EMAIL = 'support@benovatechcorp.com';

export const SELECT_SERVICE_EVENT = 'benova:select-service';

export const CONTACT_SERVICE_OPTIONS = [
	'Oracle E-Business Suite (EBS)',
	'Oracle Fusion Cloud & OIC',
	'Oracle Analytics Cloud (OAC)',
	'Azure DevOps & CI/CD',
	'Enterprise Integrations & Data Migration',
	'Managed Services & Production Support',
	'Something else',
] as const;

export function selectContactService(service: string) {
	if (typeof window === 'undefined') {
		return;
	}

	window.dispatchEvent(new CustomEvent<string>(SELECT_SERVICE_EVENT, { detail: service }));
}
