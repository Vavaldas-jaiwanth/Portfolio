import { motion } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit:    { opacity: 0, x: -40 }
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.35
};

const PageTransition = ({ children }) => (
  <motion.div
    className="flex flex-col flex-1 overflow-hidden"
    variants={pageVariants}
    initial="initial"
    animate="animate"
    exit="exit"
    transition={pageTransition}
  >
    {children}
  </motion.div>
);

export default PageTransition;
