"use client";

import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useOrderModal } from '@/context/OrderModalContext';

interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

interface MenuCategory {
  name: string;
  dishes: Dish[];
}

const menuCategories: MenuCategory[] = [
  {
    name: 'Starters',
    dishes: [
      {
        id: 's1',
        name: 'Bruschetta',
        description: 'Toasted bread with fresh tomatoes, basil, and olive oil',
        price: 12,
        image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&q=80',
      },
      {
        id: 's2',
        name: 'Caesar Salad',
        description: 'Crisp romaine, parmesan, croutons, and house dressing',
        price: 14,
        image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&q=80',
      },
      {
        id: 's3',
        name: 'Soup of the Day',
        description: 'Chef\'s daily creation with fresh seasonal ingredients',
        price: 10,
        image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80',
      },
    ],
  },
  {
    name: 'Main Course',
    dishes: [
      {
        id: 'm1',
        name: 'Grilled Ribeye',
        description: '12oz prime ribeye with garlic butter and roasted potatoes',
        price: 45,
        image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&q=80',
      },
      {
        id: 'm2',
        name: 'Lobster Tail',
        description: 'Butter-poached lobster with seasonal vegetables',
        price: 58,
        image: 'https://images.unsplash.com/photo-1553247407-23251ce81f59?w=400&q=80',
      },
      {
        id: 'm3',
        name: 'Duck Confit',
        description: 'Slow-cooked duck leg with cherry reduction',
        price: 38,
        image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&q=80',
      },
      {
        id: 'm4',
        name: 'Vegetable Risotto',
        description: 'Creamy arborio rice with seasonal vegetables',
        price: 26,
        image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&q=80',
      },
    ],
  },
  {
    name: 'Desserts',
    dishes: [
      {
        id: 'd1',
        name: 'Tiramisu',
        description: 'Classic Italian dessert with espresso and mascarpone',
        price: 12,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80',
      },
      {
        id: 'd2',
        name: 'Crème Brûlée',
        description: 'Vanilla custard with caramelized sugar crust',
        price: 10,
        image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80',
      },
      {
        id: 'd3',
        name: 'Chocolate Fondant',
        description: 'Warm chocolate cake with molten center',
        price: 14,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80',
      },
    ],
  },
];

export default function FullMenu() {
  const { addToCart } = useCart();
  const { openOrderModal } = useOrderModal();

  const handleOrderNow = (dish: Dish) => {
    openOrderModal([dish]);
  };

  const handleAddToCart = (dish: Dish) => {
    addToCart({ id: dish.id, name: dish.name, price: dish.price });
  };

  return (
    <section id="menu" className="py-16 md:py-24 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            Our Menu
          </h2>
          <p className="text-primary-700 text-lg max-w-2xl mx-auto">
            Explore our complete selection of culinary delights
          </p>
        </div>

        {menuCategories.map((category) => (
          <div key={category.name} className="mb-16">
            <h3 className="font-serif text-3xl font-bold text-primary-900 mb-8 pb-2 border-b-2 border-accent-600">
              {category.name}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.dishes.map((dish) => (
                <div
                  key={dish.id}
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="relative h-48">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="font-serif text-xl font-bold text-primary-900 mb-2">
                      {dish.name}
                    </h4>
                    <p className="text-primary-600 text-sm mb-3">{dish.description}</p>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xl font-bold text-accent-600">
                        ${dish.price}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleOrderNow(dish)}
                        className="flex-1 bg-accent-600 hover:bg-accent-700 text-white py-2 px-3 rounded-sm text-sm font-medium transition-colors"
                      >
                        Order Now
                      </button>
                      <button
                        onClick={() => handleAddToCart(dish)}
                        className="flex-1 border-2 border-accent-600 text-accent-600 hover:bg-accent-600 hover:text-white py-2 px-3 rounded-sm text-sm font-medium transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
