export const CONTACT_EMAIL = 'info@benovatechcorp.com';

export const SELECT_SERVICE_EVENT = 'benova:select-service';

export const CONTACT_SERVICE_OPTIONS = [
	'Oracle EBS & Applications',
	'Cloud & AWS Engineering',
	'Data Migration & Interfaces',
	'Programming & Automation',
	'Emerging & Custom Solutions',
	'Ongoing IT support',
	'Something else',
] as const;

export function selectContactService(service: string) {
	if (typeof window === 'undefined') {
		return;
	}

	window.dispatchEvent(new CustomEvent<string>(SELECT_SERVICE_EVENT, { detail: service }));
}
