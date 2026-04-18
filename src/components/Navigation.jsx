import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function Navigation({ scrolled }) {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const navItems = [
    "About",
    "Skills",
    "Experience",
    "Internships",
    "Projects",
    "Certifications",
    "Contact",
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? isDark
            ? "bg-slate-900/95 backdrop-blur-md shadow-2xl"
            : "bg-white/90 backdrop-blur-md shadow-xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.a
            href="#home"
            onClick={() => scrollToSection("home")}
            className="gradient-text text-2xl font-bold cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            DM
          </motion.a>

          <div className="hidden md:flex gap-8 items-center">
            {navItems.map((item) => (
              <motion.button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className={`relative transition-colors group ${
                  isDark
                    ? "text-gray-300 hover:text-cyan-400"
                    : "text-amber-900 hover:text-orange-600"
                }`}
                whileHover={{ scale: 1.05 }}
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-pink-400 group-hover:w-full transition-all duration-300"></span>
              </motion.button>
            ))}
          </div>

          <div className="hidden md:flex gap-4 items-center">
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-lg transition-all duration-300 ${
                isDark
                  ? "bg-slate-800 hover:bg-slate-700 text-yellow-400"
                  : "bg-orange-200 hover:bg-orange-300 text-orange-700"
              }`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>
            <a href="mailto:dreamymedhi11@gmail.com" className="btn-primary">
              Get in Touch
            </a>
          </div>

          <div className="md:hidden flex gap-2 items-center">
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2 rounded-lg transition-all duration-300 ${
                isDark
                  ? "text-yellow-400 bg-slate-800/50"
                  : "text-orange-700 bg-orange-200/50"
              }`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>
            <button
              className={`transition-colors duration-300 ${
                isDark ? "text-cyan-400" : "text-orange-600"
              }`}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`md:hidden pb-4 border-t transition-colors duration-300 ${
              isDark ? "border-slate-700" : "border-orange-200"
            }`}
          >
            <div className="flex flex-col gap-3 pt-4">
              {navItems.map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-left py-2 pl-4 transition-colors duration-300 ${
                    isDark
                      ? "text-gray-300 hover:text-cyan-400"
                      : "text-amber-900 hover:text-orange-600"
                  }`}
                  whileHover={{ x: 10 }}
                >
                  {item}
                </motion.button>
              ))}
              <a
                href="mailto:dreamymedhi11@gmail.com"
                className="btn-primary mt-4 text-center"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
