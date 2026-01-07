import { Element } from "react-scroll";
import { motion } from "motion/react";
import { MdEmail } from "react-icons/md";
import { FaLinkedinIn } from "react-icons/fa";

export const CTA = () => {
  return (
    <Element name="contacto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { duration: 3 } }}
        className="mb-20 "
      >
        <h2 className="text-center md:text-6xl">¿Trabajamos juntos?</h2>
        <div className="flex justify-center gap-10 mt-10">
          <motion.a
            href="mailto:hackc7360@gmail.com"
            target="_blank"
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.5 },
              cursor: "pointer",
            }}
          >
            <MdEmail size={24} />
          </motion.a>

          <motion.a
            href="https://www.linkedin.com/in/alfonsodeveloper/"
            target="_blank"
            whileHover={{
              scale: 1.1,
              transition: { duration: 0.5 },
              cursor: "pointer",
            }}
          >
            <FaLinkedinIn size={24} />
          </motion.a>
        </div>
      </motion.div>
    </Element>
  );
};
