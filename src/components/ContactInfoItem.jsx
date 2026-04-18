import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

export default function ContactInfoItem({
  icon: Icon,
  label,
  value,
  href,
  isLink = false,
}) {
  const { isDark } = useTheme();
  const Component = isLink ? "a" : "div";

  return (
    <Component
      href={isLink ? href : undefined}
      className={`flex items-center gap-3 transition-colors ${
        isDark ? "text-gray-300" : "text-amber-900"
      }`}
    >
      <Icon
        size={20}
        className={
          isDark
            ? isLink
              ? "text-cyan-400"
              : "text-purple-400"
            : isLink
              ? "text-orange-600"
              : "text-orange-500"
        }
      />
      <span>{value}</span>
    </Component>
  );
}
