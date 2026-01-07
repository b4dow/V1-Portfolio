import type { ReactNode } from "react";
import { motion } from "motion/react";

interface Props {
  url?: string;
  children: ReactNode;
}

export const Button = ({ children, url }: Props) => {
  return (
    <motion.a
      href={url ?? "#"}
      target="_blank"
      initial={{ scale: 0.5, transition: { duration: 0.5 } }}
      animate={{ scale: 1, transition: { duration: 1 } }}
      whileHover={{
        scale: 1.1,

        transition: { duration: 0.5, ease: "easeInOut" },
      }}
      className=" text-xs px-3 py-2 flex items-center justify-center bg-[#EEF2FF]  rounded-full "
    >
      {children}
    </motion.a>
  );
};
