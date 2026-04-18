import { motion } from "framer-motion";
import { Github, ExternalLink, Code2 } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function ProjectCard({
  title,
  description,
  tech,
  category,
  highlights,
  image,
  delay = 0,
}) {
  const { isDark } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      <div className="glass-effect p-6 h-full hover:bg-white/20 transition-all duration-300 overflow-hidden">
        {/* Animated Background Effect */}
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-br from-cyan-500/20 to-pink-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <div className="relative z-10">
          {/* Project Image/Icon */}
          <div className="text-6xl mb-4">{image}</div>

          {/* Title and Category */}
          <div className="mb-3">
            <div className="flex items-center justify-between mb-2">
              <h3
                className={`text-xl font-bold transition-colors ${isDark ? "text-white group-hover:text-cyan-400" : "text-amber-900 group-hover:text-orange-600"}`}
              >
                {title}
              </h3>
              <Code2
                size={20}
                className={`transition-all ${isDark ? "text-cyan-400 opacity-0 group-hover:opacity-100" : "text-orange-600 opacity-0 group-hover:opacity-100"}`}
              />
            </div>
            <p
              className={`text-xs font-mono w-fit px-2 py-1 rounded transition-colors ${isDark ? "text-cyan-400 bg-cyan-400/20" : "text-orange-800 bg-orange-200"}`}
            >
              {category}
            </p>
          </div>

          {/* Description */}
          <p
            className={`text-sm mb-4 leading-relaxed transition-colors ${isDark ? "text-gray-300" : "text-amber-900"}`}
          >
            {description}
          </p>

          {/* Highlights */}
          <div className="mb-4">
            <p
              className={`text-xs mb-2 transition-colors ${isDark ? "text-gray-400" : "text-amber-800"}`}
            >
              Key Features:
            </p>
            <div className="flex flex-wrap gap-2">
              {highlights.map((highlight, idx) => (
                <span
                  key={idx}
                  className={`text-xs px-2 py-1 rounded-full transition-colors ${isDark ? "bg-pink-400/20 text-pink-300" : "bg-orange-100 text-orange-800"}`}
                >
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="mb-6">
            <p
              className={`text-xs mb-2 transition-colors ${isDark ? "text-gray-400" : "text-amber-800"}`}
            >
              Technologies:
            </p>
            <div className="flex flex-wrap gap-2">
              {tech.map((t, idx) => (
                <span
                  key={idx}
                  className="text-xs px-2 py-1 bg-white/10 border border-white/20 rounded-full text-cyan-400 transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div
            className="flex gap-3 pt-4 border-t transition-colors"
            style={{
              borderTopColor: isDark
                ? "rgba(255,255,255,0.1)"
                : "rgba(217,119,6,0.2)",
            }}
          >
            {/* <button
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all duration-300 border ${
                isDark
                  ? "bg-cyan-500/10 hover:bg-cyan-500/20 border-cyan-500/30 text-cyan-400"
                  : "bg-orange-600/20 hover:bg-orange-600/30 border-orange-600 text-orange-900"
              }`}
            >
              <Github size={16} />
              Code
            </button>
            <button
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-semibold transition-all duration-300 border ${
                isDark
                  ? "bg-pink-500/10 hover:bg-pink-500/20 border-pink-500/30 text-pink-400"
                  : "bg-red-600/20 hover:bg-red-600/30 border-red-600 text-red-900"
              }`}
            >
              <ExternalLink size={16} />
              Demo
            </button> */}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
