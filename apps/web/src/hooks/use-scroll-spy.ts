import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in view using IntersectionObserver,
 * so the header nav can highlight the active section as the visitor scrolls.
 */
export function useScrollSpy(ids: string[], offset = 120) {
	const [activeId, setActiveId] = useState<string | null>(null);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						setActiveId(entry.target.id);
					}
				}
			},
			{ rootMargin: `-${offset}px 0px -55% 0px`, threshold: 0 },
		);

		for (const id of ids) {
			const el = document.getElementById(id);
			if (el) observer.observe(el);
		}
		return () => observer.disconnect();
	}, [ids.join(','), offset]);

	return activeId;
}
