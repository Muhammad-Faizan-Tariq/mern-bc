export default function Input({ label, ...props }) {
  return (
    <div className="flex flex-col gap-2">
      {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
      <input 
        className="border border-gray-300 px-4 py-3 rounded-lg bg-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all disabled:bg-gray-50 disabled:cursor-not-allowed" 
        {...props} 
      />
    </div>
  );
}
