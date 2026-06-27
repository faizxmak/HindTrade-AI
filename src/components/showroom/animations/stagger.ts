import { Variants } from "framer-motion";

export const staggerContainer: Variants = {
  animate: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

export const staggerItem: Variants = {
  initial: { opacity: 0, y: 40, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease: [0.25, 1, 0.5, 1] } },
};
