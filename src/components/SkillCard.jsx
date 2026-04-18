import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function SkillCard({ title, color, skills, delay = 0 }) {
  const { isDark } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="group relative"
    >
      <div className="glass-effect p-6 hover:bg-white/20 transition-all duration-300 h-full">
        {/* Gradient Background on Hover */}
        <div
          className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl bg-gradient-to-br ${color}`}
        ></div>

        <div className="relative z-10">
          <h3
            className={`text-xl font-bold mb-4 bg-gradient-to-r ${color} bg-clip-text text-transparent`}
          >
            {title}
          </h3>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + idx * 0.05 }}
                className={`px-3 py-1.5 rounded-full text-sm border transition-all duration-300 cursor-default ${
                  isDark
                    ? "bg-white/10 hover:bg-white/20 border-white/10 hover:border-white/30"
                    : "bg-orange-100 hover:bg-orange-200 border-orange-300 hover:border-orange-400 text-amber-800"
                }`}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
