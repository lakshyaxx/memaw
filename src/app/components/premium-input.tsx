import { motion } from "motion/react";
import { useState } from "react";

interface PremiumInputProps {
  label: string;
  type?: string;
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  placeholder?: string;
  rows?: number;
  textarea?: boolean;
}

export function PremiumInput({
  label,
  type = "text",
  id,
  name,
  value,
  onChange,
  required = false,
  placeholder = "",
  rows = 4,
  textarea = false,
}: PremiumInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onChange(e);
    setHasValue(e.target.value.length > 0);
  };

  const baseStyles = "w-full px-4 py-3 bg-[#F6F6F7] rounded-lg focus:outline-none transition-all";

  const InputComponent = textarea ? "textarea" : "input";

  return (
    <motion.div className="relative">
      <motion.label
        htmlFor={id}
        className="block text-sm mb-2 text-[#6B6B6B]"
        animate={{
          color: isFocused ? "#0A0A0A" : "#6B6B6B",
        }}
        transition={{ duration: 0.2 }}
      >
        {label} {required && "*"}
      </motion.label>
      <motion.div
        className="relative"
        animate={{
          scale: isFocused ? 1.01 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <InputComponent
          type={textarea ? undefined : type}
          id={id}
          name={name}
          required={required}
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={baseStyles}
          placeholder={placeholder}
          rows={textarea ? rows : undefined}
          style={{
            resize: textarea ? "none" : undefined,
          }}
        />
        <motion.div
          className="absolute inset-0 rounded-lg pointer-events-none"
          animate={{
            boxShadow: isFocused
              ? "0 0 0 2px #111111, 0 8px 24px rgba(0, 0, 0, 0.08)"
              : "0 0 0 0px transparent, 0 0 0 rgba(0, 0, 0, 0)",
          }}
          transition={{ duration: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </motion.div>
    </motion.div>
  );
}
