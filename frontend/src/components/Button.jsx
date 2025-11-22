export default function Button({ children, onClick, className = "", ...rest }) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-sm disabled:opacity-60 disabled:cursor-not-allowed transition-all font-medium ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
