import About from "./components/About.jsx";
import ChatAssistant from "./components/ChatAssistant.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Projects from "./components/Projects.jsx";

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[60] rounded-full bg-gold px-4 py-2 text-sm font-bold text-ink focus:not-sr-only"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="pt-[4.5rem]">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ChatAssistant />
    </>
  );
}

