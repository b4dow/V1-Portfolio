import { motion } from "motion/react";
import type { ReactNode } from "react";

interface TechStackI {
  logo: ReactNode;
  name: string;
}

export const TechStack = ({ logo, name }: TechStackI) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1, transition: { duration: 3 } }}
      className="flex flex-col items-center justify-center  md:grid-cols-4"
    >
      {logo}
      <p className="text-xs md:text-lg text-center pt-2">{name}</p>
    </motion.div>
  );
};
