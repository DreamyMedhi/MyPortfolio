import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function SectionHeader({ title }) {
  const { isDark } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mb-12"
    >
      <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
        {title}
      </h2>
      <div
        className={`h-1 w-20 rounded-full ${
          isDark
            ? "bg-gradient-to-r from-cyan-400 to-pink-400"
            : "bg-gradient-to-r from-orange-600 to-red-600"
        }`}
      ></div>
    </motion.div>
  );
}
