import { LuGithub } from "react-icons/lu";
import { Button } from "./Button";
import { motion } from "motion/react";

export const Header = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        transition: { duration: 0.5, ease: "easeInOut" },
      }}
      whileInView={{
        opacity: 1,
        transition: { duration: 3, ease: "easeInOut" },
      }}
    >
      <div className="mx-auto mt-10 w-[161px] h-[161px] rounded-full bg-[url(/luis.jpg)] bg-center bg-cover border border-[#f5f5f5]" />
      <h1 className="text-center mb-2 md:mb-0 text-xl md:text-3xl mt-4">
        Luis Alfonso Cañari Chumpitazi
      </h1>
      <h2 className="text-center text-xl md:text-3xl">Frontend Developer</h2>
      <div className="flex justify-center items-center gap-5 mt-5">
        <motion.a
          href="https://github.com/b4dow"
          target="_blank"
          initial={{ scale: 0.5, transition: { duration: 0.5 } }}
          animate={{ scale: 1, transition: { duration: 1 } }}
          whileHover={{
            scale: 1.1,
            transition: { duration: 0.5, ease: "easeInOut" },
            cursor: "pointer",
          }}
        >
          <LuGithub size={24} />
        </motion.a>
        <Button url="https://drive.google.com/file/d/1RF4LtEJxEwOapQY5rG28aFVBN9-1T2P_/view?usp=sharing">
          Descargar CV
        </Button>
      </div>
    </motion.div>
  );
};
