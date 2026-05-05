import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
          alt="Restaurant interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-primary-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        <p className="text-accent-300 text-lg md:text-xl font-medium tracking-widest uppercase mb-4 animate-fade-in">
          Welcome to
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
          La Cuisine
        </h1>
        <p className="text-primary-100 text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl mx-auto font-light">
          Experience the art of fine dining with exquisite flavors, elegant ambiance, and impeccable service
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="inline-block bg-accent-600 hover:bg-accent-700 text-white px-8 py-4 rounded-sm text-lg font-medium transition-all transform hover:scale-105 shadow-lg"
          >
            Explore Menu
          </a>
          <a
            href="#contact"
            className="inline-block border-2 border-white text-white hover:bg-white hover:text-primary-900 px-8 py-4 rounded-sm text-lg font-medium transition-all"
          >
            Reserve a Table
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
