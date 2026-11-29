export const CONTACT_EMAIL = 'info@benovatechcorp.com';

export const SELECT_SERVICE_EVENT = 'benova:select-service';

export function selectContactService(service: string) {
	if (typeof window === 'undefined') {
		return;
	}

	window.dispatchEvent(new CustomEvent<string>(SELECT_SERVICE_EVENT, { detail: service }));
}
