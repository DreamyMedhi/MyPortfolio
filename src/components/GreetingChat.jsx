import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function GreetingChat() {
  const { isDark } = useTheme();
  const hour = new Date().getHours();
  const greeting =
    hour < 12
      ? "Good Morning!"
      : hour < 18
        ? "Good Afternoon!"
        : "Good Evening!";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
      className={`flex items-end gap-3 max-w-xs ${
        isDark ? "text-white" : "text-amber-900"
      }`}
    >
      {/* Avatar */}
      <div
        className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${
          isDark
            ? "bg-gradient-to-br from-cyan-500 to-purple-500"
            : "bg-gradient-to-br from-orange-400 to-pink-400"
        }`}
      >
        👋
      </div>

      {/* Chat Bubble */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className={`px-6 py-4 rounded-3xl rounded-bl-sm font-semibold text-lg shadow-lg ${
          isDark
            ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30"
            : "bg-orange-100 border border-orange-300 shadow-xl"
        }`}
      >
        <p>{greeting}</p>
        <p className="text-sm font-normal opacity-80 mt-1">
          Welcome aboard! 🚀
        </p>
      </motion.div>
    </motion.div>
  );
}
