import { AnimatePresence, motion } from "motion/react";
import { UseUiStore } from "../store/use-store";
import { Link } from "react-scroll";

interface Props {
  items: Array<{
    name: string;
    slug: string;
  }>;
}

export const NavMobile = ({ items }: Props) => {
  const sideMenuOpen = UseUiStore((state) => state.isSideMenuOpen);
  const closeMenu = UseUiStore((state) => state.closeSideMenu);
  return (
    <>
      <AnimatePresence>
        {sideMenuOpen && (
          <>
            <motion.div
              layout
              initial={{ opacity: 0, x: 400 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 400 }}
              transition={{ type: "tween", duration: 0.5 }}
              className="absolute top-16 bottom-0 left-0 right-0 z-10  bg-black/60 backdrop-blur-sm"
            />
            <motion.nav
              initial={{ opacity: 0, x: 400 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 400 }}
              transition={{ type: "tween", duration: 0.5 }}
              className="absolute top-16 bottom-0 left-0 right-0 flex flex-col justify-center items-center gap-10 z-20"
            >
              {items.map((item) => (
                <Link key={item.slug} to={item.slug}>
                  <li onClick={closeMenu} className="list-none text-white">
                    {item.name}
                  </li>
                </Link>
              ))}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
