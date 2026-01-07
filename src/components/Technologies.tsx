import { Element } from "react-scroll";
import { IoLogoJavascript } from "react-icons/io";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3 } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaSass } from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import { SiPrisma } from "react-icons/si";
import { SiCssmodules } from "react-icons/si";
import { SiStyledcomponents } from "react-icons/si";
import { SiReacthookform } from "react-icons/si";
import { SiZod } from "react-icons/si";
import { FaDocker } from "react-icons/fa";
import { TechStack } from "./TechStack";
import { motion } from "motion/react";

const stacks = [
  {
    logo: <IoLogoJavascript className="text-[50px] md:text-[84px]" />,
    name: "Javascript",
  },
  {
    logo: <FaHtml5 className="text-[50px] md:text-[84px]" />,
    name: "HTML5",
  },
  {
    logo: <FaCss3 className="text-[50px] md:text-[84px]" />,
    name: "CSS3",
  },
  {
    logo: <RiTailwindCssFill className="text-[50px] md:text-[84px]" />,
    name: "TailwindCSS",
  },
  {
    logo: <FaSass className="text-[50px] md:text-[84px]" />,
    name: "SaSS",
  },
  {
    logo: <RiNextjsFill className="text-[50px] md:text-[84px]" />,
    name: "NextJS",
  },
  {
    logo: <SiPrisma className="text-[50px] md:text-[84px]" />,
    name: "Prisma",
  },
  {
    logo: <SiCssmodules className="text-[50px] md:text-[84px]" />,
    name: "CSS Modules",
  },
  {
    logo: <SiStyledcomponents className="text-[50px] md:text-[84px]" />,
    name: "Styled Components",
  },
  {
    logo: <SiReacthookform className="text-[50px] md:text-[84px]" />,
    name: "React Hook Form",
  },
  {
    logo: <SiZod className="text-[50px] md:text-[84px]" />,
    name: "Zod",
  },
  {
    logo: <FaDocker className="text-[50px] md:text-[84px]" />,
    name: "Docker",
  },
];

export const Technologies = () => {
  return (
    <Element name="tecnologias">
      <div className="mb-32">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { duration: 3 } }}
          className="text-lg md:text-2xl mb-6"
        >
          Tecnologías
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-20 ">
          {stacks.map((stack) => (
            <TechStack logo={stack.logo} name={stack.name} />
          ))}
        </div>
      </div>
    </Element>
  );
};
