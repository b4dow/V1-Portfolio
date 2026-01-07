import { Background } from "../components/Background";
import { CTA } from "../components/CTA";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Nav } from "../components/Nav";
import { Projects } from "../components/Projects";
import { Technologies } from "../components/Technologies";

export function Home() {
  return (
    <div className="py-5 max-w-5xl mx-auto text-primary ">
      <Nav />
      <Header />
      <Background />
      <Technologies />
      <Projects />
      <CTA />
      <Footer />
    </div>
  );
}
