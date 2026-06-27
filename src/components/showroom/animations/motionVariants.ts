import { Variants } from "framer-motion";

export const cinematicEnter: Variants = {
  initial: { opacity: 0, y: 30, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.4 } },
};
