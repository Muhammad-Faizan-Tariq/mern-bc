export default function Card({ children, className = "" }) {
  return (
    <div className={`p-6 bg-white rounded-xl shadow-sm ${className}`}>
      {children}
    </div>
  );
}
