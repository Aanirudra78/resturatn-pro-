import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-primary-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <h3 className="font-serif text-3xl font-bold text-white mb-4">
              La Cuisine
            </h3>
            <p className="text-primary-300 mb-4 max-w-md">
              Experience the art of fine dining with exquisite flavors, elegant ambiance, 
              and impeccable service. Join us for an unforgettable culinary journey.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="hover:text-accent-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-accent-400 transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-accent-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-accent-400 transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 bg-primary-800 hover:bg-accent-600 rounded-full transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 bg-primary-800 hover:bg-accent-600 rounded-full transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center w-10 h-10 bg-primary-800 hover:bg-accent-600 rounded-full transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-800 pt-8 text-center">
          <p className="text-primary-400">
            © {new Date().getFullYear()} La Cuisine. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
