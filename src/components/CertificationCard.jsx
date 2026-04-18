import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
export default function CertificationCard({
  title,
  provider,
  skills,
  icon,
  delay = 0,
  isCertification = true,
  link,
}) {
  const handleClick = () => {
    if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      onClick={handleClick} // 👈 handle click
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ x: 10 }}
      className="glass-effect p-6 hover:bg-white/20 transition-all duration-300 group cursor-pointer relative cursor-pointer"
    >
      <div className="flex gap-4">
        <div className="text-3xl">{icon}</div>
        <div className="flex-1">
          <h4
            className={`font-bold group-hover:text-pink-400 transition-colors mb-1 ${
              isCertification ? "text-cyan-400" : "text-purple-400"
            }`}
          >
            {title}
          </h4>
          {provider && <p className="text-sm text-gray-400 mb-3">{provider}</p>}
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, idx) => (
              <span
                key={idx}
                className={`text-xs px-2 py-1 rounded-full ${
                  isCertification
                    ? "bg-cyan-100 text-cyan-900"
                    : "bg-purple-100 text-purple-900"
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        {isCertification && (
          <CheckCircle2
            size={20}
            className="text-green-400 mt-1 flex-shrink-0"
          />
        )}
      </div>
    </motion.div>
  );
}
