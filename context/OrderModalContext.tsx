"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

interface Dish {
  id: string;
  name: string;
  price: number;
}

interface OrderModalContextType {
  isOpen: boolean;
  selectedDishes: Dish[];
  openOrderModal: (dishes: Dish[]) => void;
  closeOrderModal: () => void;
}

const OrderModalContext = createContext<OrderModalContextType | undefined>(undefined);

export function OrderModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDishes, setSelectedDishes] = useState<Dish[]>([]);

  const openOrderModal = (dishes: Dish[]) => {
    setSelectedDishes(dishes);
    setIsOpen(true);
  };

  const closeOrderModal = () => {
    setIsOpen(false);
    setSelectedDishes([]);
  };

  return (
    <OrderModalContext.Provider value={{ isOpen, selectedDishes, openOrderModal, closeOrderModal }}>
      {children}
    </OrderModalContext.Provider>
  );
}

export function useOrderModal() {
  const context = useContext(OrderModalContext);
  if (context === undefined) {
    throw new Error('useOrderModal must be used within an OrderModalProvider');
  }
  return context;
}

export const openOrderModal = (dishes: Dish[]) => {
  // This is a placeholder - actual implementation needs to be done within a component
  console.error('openOrderModal called outside of React context');
};
