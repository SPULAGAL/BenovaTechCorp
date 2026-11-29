import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ScrollRevealProps {
	children: ReactNode;
	className?: string;
	delay?: number;
	y?: number;
}

/**
 * Reveals its children with a gentle upward fade as it scrolls into view.
 * Below-the-fold content only — the server HTML still reads well, and
 * reduced-motion visitors see the content with no movement.
 */
export function ScrollReveal({ children, className, delay = 0, y = 28 }: ScrollRevealProps) {
	const reduce = useReducedMotion();
	return (
		<motion.div
			className={className}
			initial={reduce ? false : { opacity: 0, y }}
			whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
			viewport={{ once: true, margin: '-60px' }}
			transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
		>
			{children}
		</motion.div>
	);
}
