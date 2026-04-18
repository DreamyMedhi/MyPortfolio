import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

export default function CursorGlow() {
  const cursorRef = useRef(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`pointer-events-none fixed w-96 h-96 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300 ${
        isDark
          ? "bg-gradient-to-r from-cyan-500/40 via-purple-500/40 to-pink-500/40"
          : "bg-gradient-to-r from-orange-400/50 via-pink-400/50 to-orange-300/50"
      }`}
      style={{
        filter: isDark ? "blur(80px)" : "blur(60px)",
        boxShadow: isDark
          ? "0 0 60px rgba(6, 182, 212, 0.4), inset 0 0 60px rgba(139, 92, 246, 0.3)"
          : "0 0 80px rgba(251, 146, 60, 0.5), inset 0 0 60px rgba(251, 113, 133, 0.3)",
      }}
    />
  );
}
