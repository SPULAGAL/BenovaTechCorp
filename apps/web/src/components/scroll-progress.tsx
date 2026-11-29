import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/**
 * Thin progress bar pinned along the header bottom showing page scroll depth.
 */
export function ScrollProgress() {
	const reduce = useReducedMotion();
	const { scrollYProgress } = useScroll();
	const scaleX = useSpring(scrollYProgress, {
		stiffness: 180,
		damping: 28,
		restDelta: 0.001,
	});

	if (reduce) {
		return null;
	}

	return (
		<motion.div
			className="scroll-progress"
			style={{ scaleX }}
			aria-hidden="true"
		/>
	);
}
