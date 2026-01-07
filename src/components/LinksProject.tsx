import { motion } from "motion/react";
import { FaLink } from "react-icons/fa6";
import { LuGithub } from "react-icons/lu";

interface Props {
  github?: string;
  preview: string;
}

export const LinksProject = ({ github, preview }: Props) => {
  return (
    <div className=" flex gap-4">
      {github && (
        <motion.a
          href={github}
          target="_blank"
          whileHover={{
            color: "#1F2937",
            scale: 1.1,
            transition: { duration: 0.5, ease: "easeInOut" },
          }}
        >
          <LuGithub size={24} />
        </motion.a>
      )}
      <motion.a
        href={preview}
        target="_blank"
        whileHover={{
          color: "#1F2937",
          scale: 1.1,
          transition: { duration: 0.5, ease: "easeInOut" },
        }}
      >
        <FaLink size={24} />
      </motion.a>
    </div>
  );
};
