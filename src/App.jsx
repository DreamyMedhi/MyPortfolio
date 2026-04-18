import { useState, useEffect } from "react";
import { useTheme } from "./context/ThemeContext";
import Navigation from "./components/Navigation";
import WelcomePopup from "./components/WelcomePopup";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Internships from "./components/Internships";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const { isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`transition-colors duration-500 min-h-screen ${
        isDark
          ? "bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white"
          : "bg-gradient-to-b from-slate-50 via-blue-50 to-slate-100 text-slate-900"
      }`}
    >
      <WelcomePopup />
      <Navigation scrolled={scrolled} />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Internships />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
    </div>
  );
}
