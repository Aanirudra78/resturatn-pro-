import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';

export default function Info() {
  const whatsappNumber = '1234567890'; // Replace with actual restaurant WhatsApp number

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent('Hello, I would like to place an order.');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-primary-900 text-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            Visit Us
          </h2>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">
            We'd love to serve you. Find all the information you need below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Location */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-600 rounded-full mb-4">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">Location</h3>
            <p className="text-primary-200">
              123 Gourmet Street
              <br />
              Culinary District
              <br />
              New York, NY 10001
            </p>
          </div>

          {/* Phone */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-600 rounded-full mb-4">
              <Phone className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">Phone</h3>
            <p className="text-primary-200">
              +1 (555) 123-4567
              <br />
              +1 (555) 987-6543
            </p>
          </div>

          {/* Hours */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-600 rounded-full mb-4">
              <Clock className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">Hours</h3>
            <p className="text-primary-200">
              Mon - Thu: 11am - 10pm
              <br />
              Fri - Sat: 11am - 11pm
              <br />
              Sunday: 12pm - 9pm
            </p>
          </div>

          {/* WhatsApp */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-600 rounded-full mb-4">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-2">WhatsApp</h3>
            <p className="text-primary-200 mb-4">
              Order directly via WhatsApp
            </p>
            <button
              onClick={handleWhatsAppOrder}
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-sm font-medium transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Order Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
