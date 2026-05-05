"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SpecialDishes from "@/components/SpecialDishes";
import FullMenu from "@/components/FullMenu";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Info from "@/components/Info";
import Footer from "@/components/Footer";
import OrderModal from "@/components/OrderModal";
import { CartProvider } from "@/context/CartContext";
import { OrderModalProvider } from "@/context/OrderModalContext";

export default function Home() {
  return (
    <CartProvider>
      <OrderModalProvider>
        <div className="min-h-screen">
          <Navigation />
          <Hero />
          <SpecialDishes />
          <FullMenu />
          <About />
          <Gallery />
          <Info />
          <Footer />
          <OrderModal />
        </div>
      </OrderModalProvider>
    </CartProvider>
  );
}
