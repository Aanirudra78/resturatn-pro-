import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-primary-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-96 lg:h-[500px]">
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
              alt="Restaurant chef"
              fill
              className="object-cover rounded-lg shadow-xl"
            />
          </div>
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary-900 mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-primary-700 text-lg">
              <p>
                Founded in 2010, La Cuisine began as a humble family kitchen with a simple dream: 
                to bring authentic, soulful cuisine to our community. What started as a small 
                neighborhood bistro has blossomed into a destination for food enthusiasts seeking 
                exceptional dining experiences.
              </p>
              <p>
                Our culinary philosophy is rooted in tradition while embracing innovation. We 
                source the freshest local ingredients, partnering with farmers and artisans who 
                share our commitment to quality. Every dish tells a story, crafted with passion 
                and served with warmth.
              </p>
              <p>
                Today, we continue to honor our founding principles while pushing culinary 
                boundaries. Our team of talented chefs brings diverse expertise from around the 
                world, creating a menu that celebrates both classic techniques and contemporary 
                creativity. Join us for an unforgettable journey of flavors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
