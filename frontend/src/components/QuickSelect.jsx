export default function QuickSelect({ title, items, onSelect, color = 'indigo' }) {
  if (!items || items.length === 0) return null

  const colorClasses = {
    indigo: 'bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-100 hover:bg-indigo-100 text-indigo-700 border-indigo-200',
    green: 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-100 hover:bg-green-100 text-green-700 border-green-200',
  }

  const buttonColorClasses = {
    indigo: 'bg-white hover:bg-indigo-100 text-indigo-700 border-indigo-200',
    green: 'bg-white hover:bg-green-100 text-green-700 border-green-200',
  }

  return (
    <div className={`p-4 rounded-lg border ${colorClasses[color]}`}>
      <p className="text-xs font-semibold text-gray-700 mb-3">{title}:</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item.address || item.value}
            onClick={() => onSelect(item.address || item.value)}
            className={`px-3 py-1.5 text-sm rounded-lg border transition-all hover:shadow-sm font-medium ${buttonColorClasses[color]}`}
            title={item.note || item.name}
          >
            {item.symbol || item.name}
          </button>
        ))}
      </div>
    </div>
  )
}

