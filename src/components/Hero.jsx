import { motion } from "framer-motion";
import { ChevronDown, Code2, Brain, Zap } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function Hero() {
  const { isDark } = useTheme();
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-10 px-4 relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-float"></div>
      <div
        className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/20 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-float"
        style={{ animationDelay: "2s" }}
      ></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/10 rounded-full mix-blend-screen filter blur-3xl opacity-10"></div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <motion.div variants={item}>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <span
              className={`font-mono text-sm ${
                isDark ? "text-cyan-400" : "text-orange-600"
              }`}
            >
              Welcome to my portfolio
            </span>
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
          </div>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-6xl md:text-7xl font-bold mb-6"
        >
          <span className="gradient-text">Dreamy Medhi</span>
        </motion.h1>

        <motion.p
          variants={item}
          className={`text-2xl md:text-3xl mb-6 transition-colors duration-300 ${
            isDark ? "text-gray-300" : "text-slate-600"
          }`}
        >
          Frontend Developer • Product Manager • AI Enthusiast
        </motion.p>

        <motion.p
          variants={item}
          className={`text-lg mb-12 max-w-2xl mx-auto leading-relaxed transition-colors duration-300 ${
            isDark ? "text-gray-400" : "text-amber-900"
          }`}
        >
          Crafting beautiful, interactive web experiences with modern
          technologies. I blend technical expertise with product thinking to
          build solutions that matter.
        </motion.p>

        {/* Key Points */}
        <motion.div
          variants={item}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          <div className="glass-effect p-4 hover:bg-white/20 transition-all duration-300">
            <Code2
              className={`mx-auto mb-2 ${isDark ? "text-cyan-400" : "text-orange-600"}`}
              size={28}
            />
            <p
              className={`text-sm ${isDark ? "text-white" : "text-amber-900"}`}
            >
              2.5+ Years Experience
            </p>
          </div>
          <div className="glass-effect p-4 hover:bg-white/20 transition-all duration-300">
            <Brain
              className={`mx-auto mb-2 ${isDark ? "text-purple-400" : "text-orange-500"}`}
              size={28}
            />
            <p
              className={`text-sm ${isDark ? "text-white" : "text-amber-900"}`}
            >
              AI & Product Knowledge
            </p>
          </div>
          <div className="glass-effect p-4 hover:bg-white/20 transition-all duration-300">
            <Zap
              className={`mx-auto mb-2 ${isDark ? "text-pink-400" : "text-red-600"}`}
              size={28}
            />
            <p
              className={`text-sm ${isDark ? "text-white" : "text-amber-900"}`}
            >
              React & Modern Stack
            </p>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={item}
          className="flex flex-col md:flex-row gap-4 justify-center mb-12"
        >
          <a href="#projects" className="btn-primary">
            View My Work
          </a>
          <a
            href="https://www.linkedin.com/in/dreamy-medhi/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            Connect on LinkedIn
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          variants={item}
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex justify-center"
        >
          <ChevronDown
            className={`${isDark ? "text-cyan-400" : "text-orange-600"}`}
            size={32}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
