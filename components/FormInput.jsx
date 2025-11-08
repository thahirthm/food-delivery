'use client';

export default function FormInput({ label, type = 'text', placeholder, ...props }) {
  return (
    <div className="mb-4">
      {label && <label className="block mb-2 font-semibold">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        {...props}
      />
    </div>
  );
}
