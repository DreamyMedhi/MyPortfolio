import { motion } from "framer-motion";

export default function ContactMethodCard({
  icon: Icon,
  label,
  value,
  href,
  color,
  delay = 0,
}) {
  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : "_self"}
      rel={href.startsWith("http") ? "noopener noreferrer" : ""}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      whileHover={{ x: 10 }}
      className="glass-effect p-4 hover:bg-white/20 transition-all duration-300 group flex items-center gap-4"
    >
      <Icon
        size={24}
        className={`${color} group-hover:scale-110 transition-transform`}
      />
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <p className="font-medium text-cyan-400 transition-colors">{value}</p>
      </div>
    </motion.a>
  );
}
