"use client";

import { useOrderModal } from '@/context/OrderModalContext';
import { X, Phone, Mail, MapPin } from 'lucide-react';

export default function OrderModal() {
  const { isOpen, selectedDishes, closeOrderModal } = useOrderModal();

  if (!isOpen) return null;

  const total = selectedDishes.reduce((sum, dish) => sum + dish.price, 0);
  const dishList = selectedDishes.map(d => `${d.name} - $${d.price}`).join('\n');

  const handleWhatsAppOrder = () => {
    const name = (document.getElementById('customerName') as HTMLInputElement)?.value || '';
    const phone = (document.getElementById('customerPhone') as HTMLInputElement)?.value || '';
    const address = (document.getElementById('customerAddress') as HTMLTextAreaElement)?.value || '';
    const notes = (document.getElementById('orderNotes') as HTMLTextAreaElement)?.value || '';

    const message = `New Order!\n\nCustomer: ${name}\nPhone: ${phone}\nAddress: ${address}\n\nOrder:\n${dishList}\n\nTotal: $${total}\n\nNotes: ${notes}`;
    const whatsappNumber = '1234567890'; // Replace with actual WhatsApp number
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    closeOrderModal();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="font-serif text-2xl font-bold text-primary-900">Place Your Order</h2>
          <button
            onClick={closeOrderModal}
            className="text-primary-600 hover:text-primary-900 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-6">
            <h3 className="font-semibold text-primary-900 mb-3">Your Order</h3>
            {selectedDishes.map((dish) => (
              <div key={dish.id} className="flex justify-between py-2 border-b border-primary-200">
                <span className="text-primary-700">{dish.name}</span>
                <span className="font-semibold text-primary-900">${dish.price}</span>
              </div>
            ))}
            <div className="flex justify-between py-3 mt-2 border-t-2 border-primary-300">
              <span className="font-bold text-lg text-primary-900">Total</span>
              <span className="font-bold text-lg text-accent-600">${total}</span>
            </div>
          </div>

          <form className="space-y-4">
            <div>
              <label htmlFor="customerName" className="block text-sm font-medium text-primary-700 mb-1">
                Name *
              </label>
              <input
                type="text"
                id="customerName"
                required
                className="w-full px-4 py-2 border border-primary-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-600 focus:border-transparent"
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="customerPhone" className="block text-sm font-medium text-primary-700 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                id="customerPhone"
                required
                className="w-full px-4 py-2 border border-primary-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-600 focus:border-transparent"
                placeholder="Your phone number"
              />
            </div>

            <div>
              <label htmlFor="customerAddress" className="block text-sm font-medium text-primary-700 mb-1">
                Delivery Address *
              </label>
              <textarea
                id="customerAddress"
                required
                rows={3}
                className="w-full px-4 py-2 border border-primary-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-600 focus:border-transparent resize-none"
                placeholder="Your delivery address"
              />
            </div>

            <div>
              <label htmlFor="orderNotes" className="block text-sm font-medium text-primary-700 mb-1">
                Special Instructions
              </label>
              <textarea
                id="orderNotes"
                rows={2}
                className="w-full px-4 py-2 border border-primary-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-accent-600 focus:border-transparent resize-none"
                placeholder="Any special requests or notes"
              />
            </div>
          </form>
        </div>

        <div className="p-6 border-t bg-primary-50">
          <button
            onClick={handleWhatsAppOrder}
            className="w-full bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            <Phone size={20} />
            Order via WhatsApp
          </button>
          <p className="text-xs text-primary-600 text-center mt-2">
            You'll be redirected to WhatsApp to complete your order
          </p>
        </div>
      </div>
    </div>
  );
}
