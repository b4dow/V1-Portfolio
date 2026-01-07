import { Element } from "react-scroll";
import { motion } from "motion/react";
import { ListProjects } from "./ListProjects";

interface ProjectI {
  title: string;
  description: string;
  stacks: Array<string>;
  github?: string;
  preview: string;
}

const projectsData: Array<ProjectI> = [
  {
    title: "Teslo Shop",
    description: "E-commerce frontend enfocado en UI y rendimiento",
    stacks: ["NextJS", "Prisma", "React Hook Form", "TailwindCSS"],
    github: "https://github.com",
    preview: "https://teslo-shop.vercel.app/",
  },
  {
    title: "Imase",
    description: "E-commerce corporativo enfocado en Balanzas.",
    stacks: ["NextJS", "Prisma", "TailwindCSS"],
    preview: "https://imase.pe",
  },
];

export const Projects = () => {
  return (
    <Element name="proyectos">
      <motion.div
        initial={{
          opacity: 0,
        }}
        whileInView={{ opacity: 1, transition: { duration: 3 } }}
        className="mb-32"
      >
        <h2 className="mb-6 text-lg  md:text-2xl">Proyectos</h2>
        <div className="grid grid-cols-1 md:grid-cols-6   md:items-center  gap-y-7 md:gap-4">
          {projectsData.map((data) => (
            <ListProjects
              title={data.title}
              description={data.description}
              stackNames={data.stacks}
              github={data.github ?? "#"}
              preview={data.preview}
            />
          ))}
        </div>
      </motion.div>
    </Element>
  );
};
