import { useTheme } from "../context/ThemeContext";

export default function FormInput({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  isTextarea = false,
}) {
  const { isDark } = useTheme();
  const Component = isTextarea ? "textarea" : "input";

  return (
    <div>
      <label
        htmlFor={name}
        className={`block text-sm font-medium mb-2 transition-colors ${isDark ? "text-gray-300" : "text-amber-900"}`}
      >
        {label}
      </label>
      <Component
        type={!isTextarea ? type : undefined}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        rows={isTextarea ? 5 : undefined}
        className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors resize-none ${isDark ? "bg-white/10 border border-white/20 text-white placeholder-gray-500 focus:border-cyan-400" : "bg-white border border-orange-300 text-amber-900 placeholder-amber-600 focus:border-orange-600"}`}
        placeholder={placeholder}
      />
    </div>
  );
}
