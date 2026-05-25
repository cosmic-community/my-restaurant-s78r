export default function DietaryBadge({ label }: { label: string }) {
  const colorMap: Record<string, string> = {
    'Vegetarian': 'bg-green-100 text-green-800',
    'Vegan': 'bg-emerald-100 text-emerald-800',
    'Gluten-Free': 'bg-yellow-100 text-yellow-800',
    'Dairy-Free': 'bg-blue-100 text-blue-800',
    'Nut-Free': 'bg-purple-100 text-purple-800',
    'Spicy': 'bg-red-100 text-red-800'
  };
  const colorClass = colorMap[label] || 'bg-gray-100 text-gray-800';
  return (
    <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${colorClass}`}>
      {label}
    </span>
  );
}