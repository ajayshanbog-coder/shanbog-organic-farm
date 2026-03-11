import React from "react";

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-green-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-green-900 mb-6">
          About Shanbog Organic Farms
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          Located in Karnataka, our family farm has been growing coconuts and
          arecanuts for generations. We believe farming is not just business —
          it is responsibility. Every product is naturally grown without harmful
          chemicals, ensuring purity and health for your family.
        </p>
      </div>
    </section>
  );
};

export default About;