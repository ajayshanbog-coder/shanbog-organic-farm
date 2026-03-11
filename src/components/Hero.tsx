import React from "react";

const Hero: React.FC = () => {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center justify-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1598514982847-0e6b1a68b67f')",
      }}
    >
      <div className="bg-black bg-opacity-60 p-10 rounded-xl text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Pure Organic Coconut & Arecanut 🌴
        </h2>
        <p className="text-lg mb-6">
          Chemical-Free | Farm Fresh | Cash On Delivery
        </p>
        <a
          href="#contact"
          className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg text-lg font-semibold"
        >
          Order Now
        </a>
      </div>
    </section>
  );
};

export default Hero;