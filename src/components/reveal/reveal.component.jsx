import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

const Reveal = ({ as = "div", children, delay = 0, y = 26, amount = 0.2, ...rest }) => {
  const Component = motion[as];

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.75, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Reveal;
