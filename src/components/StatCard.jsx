import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function StatCard({ value, label, delay = 0 }) {
  const { isDark } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      className="glass-effect p-6 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
    >
      <h3 className="text-3xl font-bold gradient-text mb-2">{value}</h3>
      <p
        className={`transition-colors duration-300 ${isDark ? "text-gray-300" : "text-amber-800"}`}
      >
        {label}
      </p>
    </motion.div>
  );
}
