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

const specialDishes: Dish[] = [
  {
    id: '1',
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon with herbs and lemon butter',
    price: 28,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80',
  },
  {
    id: '2',
    name: 'Truffle Pasta',
    description: 'Handmade pasta with black truffle and parmesan',
    price: 32,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&q=80',
  },
  {
    id: '3',
    name: 'Wagyu Steak',
    description: 'Premium A5 Wagyu beef with roasted vegetables',
    price: 65,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&q=80',
  },
];

export default function SpecialDishes() {
  const { addToCart } = useCart();
  const { openOrderModal } = useOrderModal();

  const handleOrderNow = (dish: Dish) => {
    openOrderModal([dish]);
  };

  const handleAddToCart = (dish: Dish) => {
    addToCart({ id: dish.id, name: dish.name, price: dish.price });
  };

  return (
    <section className="py-16 md:py-24 bg-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-900 mb-4">
            Chef's Specials
          </h2>
          <p className="text-primary-700 text-lg max-w-2xl mx-auto">
            Discover our signature dishes crafted with passion and the finest ingredients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specialDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="relative h-64">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-2xl font-bold text-primary-900 mb-2">
                  {dish.name}
                </h3>
                <p className="text-primary-600 mb-4">{dish.description}</p>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-accent-600">
                    ${dish.price}
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => handleOrderNow(dish)}
                    className="flex-1 bg-accent-600 hover:bg-accent-700 text-white py-3 px-4 rounded-sm font-medium transition-colors"
                  >
                    Order Now
                  </button>
                  <button
                    onClick={() => handleAddToCart(dish)}
                    className="flex-1 border-2 border-accent-600 text-accent-600 hover:bg-accent-600 hover:text-white py-3 px-4 rounded-sm font-medium transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
