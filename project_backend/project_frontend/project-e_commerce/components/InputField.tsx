'use client';

interface InputFieldProps {
  label: string;
  type: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  className?: string;
}

export default function InputField({
  label,
  type,
  value,
  onChange,
  placeholder = '',
  className = '',
}: InputFieldProps) {
  return (
    <div className={`mb-4 ${className}`}>
      <label className="block mb-2 text-gray-700 dark:text-gray-300 font-medium">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />
    </div>
  );
}
