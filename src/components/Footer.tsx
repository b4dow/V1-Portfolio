import { motion } from "motion/react";

export const Footer = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 3 } }}
      className="border-t border-black"
    >
      <p className="py-10 text-sm text-center md:text-start md:text-lg">
        Desarrollado por LuiDev ✌
      </p>
    </motion.div>
  );
};
