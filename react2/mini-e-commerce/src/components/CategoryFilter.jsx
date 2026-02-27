import { Filter } from 'lucide-react';

const categories = ['All', 'Electronics', 'Accessories', 'Home', 'Sports'];

function CategoryFilter({ selectedCategory, onSelectCategory, sortOrder, onSortChange }) {
  return (
    <div className="mb-8 space-y-4">
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-5 h-5 text-gray-600" />
        <span className="font-medium text-gray-700">Category:</span>
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => onSelectCategory(cat)}
            className={`px-4 py-2 rounded-full transition ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="font-medium text-gray-700">Sort by price:</span>
        <select
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="default">Default</option>
          <option value="low-to-high">Low to High</option>
          <option value="high-to-low">High to Low</option>
        </select>
      </div>
    </div>
  );
}
export default CategoryFilter;