import { motion } from "motion/react";
import { Link } from "react-scroll";
import { NavMobile } from "./NavMobile";
import { UseUiStore } from "../store/use-store";

const navItems = [
  {
    name: "inicio",
    slug: "inicio",
  },
  {
    name: "sobre Mi",
    slug: "sobre_mi",
  },
  {
    name: "tecnologias",
    slug: "tecnologias",
  },
  {
    name: "proyectos",
    slug: "proyectos",
  },
  {
    name: "contacto",
    slug: "contacto",
  },
];

export const Nav = () => {
  const sideMenu = UseUiStore((state) => state.isSideMenuOpen);
  const menuOpen = UseUiStore((state) => state.openSideMenu);
  const menuClose = UseUiStore((state) => state.closeSideMenu);
  return (
    <motion.div
      initial={{ opacity: 1, translateX: -2000 }}
      animate={{ translateX: 0, transition: { duration: 2 } }}
      className="flex justify-between items-center"
    >
      <div>
        <h1 className="font-bold text-2xl ">Luis</h1>
      </div>
      <nav className="hidden gap-6 md:flex">
        {navItems.map((item, index) => (
          <Link
            to={item.slug}
            key={`${index}-${item.name}`}
            smooth={true}
            duration={900}
            className="list-none cursor-pointer transform hover:scale-110 duration-700 ease-in-out"
          >
            {item.name}
          </Link>
        ))}
      </nav>
      {!sideMenu ? (
        <motion.button className=" md:hidden " onClick={menuOpen}>
          Menu
        </motion.button>
      ) : (
        <motion.button className=" md:hidden " onClick={menuClose}>
          Close
        </motion.button>
      )}
      <NavMobile items={navItems} />
    </motion.div>
  );
};
