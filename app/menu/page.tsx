import MenuItemCard from '@/components/MenuItemCard';
import { getMenuCategories, getMenuItems, getMetafieldValue } from '@/lib/cosmic';
import { MenuItem } from '@/types';

export default async function MenuPage() {
  const [categories, items] = await Promise.all([
    getMenuCategories(),
    getMenuItems()
  ]);

  // Group items by category
  const itemsByCategory: Record<string, MenuItem[]> = {};
  const uncategorized: MenuItem[] = [];

  items.forEach(item => {
    const catId = item.metadata?.category?.id;
    if (catId) {
      if (!itemsByCategory[catId]) itemsByCategory[catId] = [];
      itemsByCategory[catId].push(item);
    } else {
      uncategorized.push(item);
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-900 mb-4">Our Menu</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          Carefully crafted dishes using the finest ingredients from local farms and producers.
        </p>
      </div>

      {categories.length === 0 && items.length === 0 && (
        <p className="text-center text-gray-500 py-12">No menu items available at this time.</p>
      )}

      {categories.map(category => {
        const categoryItems = itemsByCategory[category.id];
        if (!categoryItems || categoryItems.length === 0) return null;

        const categoryName = getMetafieldValue(category.metadata?.name) || category.title;
        const categoryDescription = getMetafieldValue(category.metadata?.description);

        return (
          <section key={category.id} className="mb-16">
            <div className="mb-8 pb-4 border-b-2 border-brand-200">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">{categoryName}</h2>
              {categoryDescription && <p className="text-gray-600">{categoryDescription}</p>}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryItems.map(item => <MenuItemCard key={item.id} item={item} />)}
            </div>
          </section>
        );
      })}

      {uncategorized.length > 0 && (
        <section className="mb-16">
          <div className="mb-8 pb-4 border-b-2 border-brand-200">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">Other Items</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {uncategorized.map(item => <MenuItemCard key={item.id} item={item} />)}
          </div>
        </section>
      )}
    </div>
  );
}