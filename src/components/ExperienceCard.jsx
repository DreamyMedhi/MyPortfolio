import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function ExperienceCard({
  role,
  company,
  period,
  location,
  highlights,
  delay = 0,
}) {
  const { isDark } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="group"
    >
      <div
        className={`glass-effect p-6 hover:bg-white/20 transition-all duration-300 border-l-4 ${
          isDark
            ? "border-cyan-400 hover:border-pink-400"
            : "border-orange-600 hover:border-red-600"
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
          <div>
            <h3
              className={`text-xl md:text-2xl font-bold transition-colors ${isDark ? "text-cyan-400 group-hover:text-pink-400" : "text-orange-600 group-hover:text-red-600"}`}
            >
              {role}
            </h3>
            <p
              className={`text-lg mt-1 transition-colors ${isDark ? "text-gray-300" : "text-amber-900"}`}
            >
              {company}
            </p>
          </div>
        </div>

        <div
          className={`flex flex-col md:flex-row md:items-center gap-4 mb-6 text-sm transition-colors ${isDark ? "text-gray-400" : "text-amber-800"}`}
        >
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-cyan-400" />
            <span>{period}</span>
          </div>

          {/* <div className="flex items-center gap-2">
            <MapPin size={16} className="text-pink-400" />
            <span>{location}</span>
          </div> */}
        </div>

        <div className="space-y-2">
          {highlights.map((highlight, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              className={`flex gap-3 transition-colors ${isDark ? "text-gray-300" : "text-amber-900"}`}
            >
              <ArrowRight
                size={16}
                className="text-cyan-400 mt-1 flex-shrink-0"
              />
              <span>{highlight}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
