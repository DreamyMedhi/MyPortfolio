import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function WelcomePopup() {
  const { isDark } = useTheme();
  const [isVisible, setIsVisible] = useState(true);

  const hour = new Date().getHours();
  const timeGreeting =
    hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.3, y: -30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.3, y: -30 }}
      transition={{ duration: 0.5, ease: "backOut" }}
      className="fixed top-20 right-6 z-50"
    >
      {/* Blinking Avatar */}
      <motion.div
        animate={{ opacity: [1, 0.4, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-4xl mb-2 ml-2"
      >
        👋
      </motion.div>

      {/* Speech Bubble */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        className={`relative px-5 py-3 rounded-2xl shadow-lg text-sm font-semibold whitespace-nowrap ${
          isDark
            ? "bg-gradient-to-r from-cyan-500 to-purple-500 text-white"
            : "bg-gradient-to-r from-orange-400 to-pink-400 text-white"
        }`}
      >
        Hi there! {timeGreeting}
        <div
          className={`absolute -top-2 left-6 w-0 h-0 border-l-4 border-r-4 border-b-4 ${
            isDark
              ? "border-l-transparent border-r-transparent border-b-cyan-500"
              : "border-l-transparent border-r-transparent border-b-orange-400"
          }`}
        ></div>
      </motion.div>
    </motion.div>
  );
}
