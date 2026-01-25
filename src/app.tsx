import { About } from "./sections/about";
import { Experience } from "./sections/experience";
import { Projects } from "./sections/projects";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { SocialLinks } from "./components/social-links";

export function App() {
  return (
    <>
      <Header />
      <main className="max-w-2xl mx-auto px-6 pt-32 pb-24 space-y-24">
        <About />
        <Experience />
        <Projects />
        <section id="contact"></section>
        <Footer />
      </main>
      <SocialLinks />
    </>
  );
}
