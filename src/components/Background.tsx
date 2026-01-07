import { Element } from "react-scroll";
import { motion } from "motion/react";

export const Background = () => {
  return (
    <Element name="sobre_mi">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{
          opacity: 1,
          transition: { duration: 3, ease: "easeIn" },
        }}
        className="my-32"
      >
        <h2 className="text-xl md:text-2xl mb-6">Sobre Mi</h2>
        <div className="flex flex-col gap-5 text-sm">
          <p>
            Soy desarrollador Frontend con un enfoque práctico y orientado a
            resultados. Me caracterizo por ser proactivo y constante.
          </p>
          <p>
            Cuando enfrento un problema, no lo dejo a medias; analizo, pruebo y
            busco soluciones hasta resolverlo.
          </p>
          <p>
            Disfruto aprender en el proceso, mejorar mis habilidades y asumir
            retos que me permitan crecer tanto a nivel técnico como profesional.
          </p>
          <p>
            Me adapto bien al trabajo en equipo, pero también soy autónomo y
            responsable con lo que se me asigna.
          </p>
        </div>
      </motion.div>
    </Element>
  );
};
