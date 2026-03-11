import React from "react";

const WhyOrganic: React.FC = () => {
  return (
    <section id="organic" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-green-900 mb-10">
          Why Choose Our Organic Products?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-green-100 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">🌿 No Chemicals</h3>
            <p>
              We never use harmful fertilizers or pesticides. Pure and natural
              farming methods only.
            </p>
          </div>

          <div className="bg-green-100 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">☀ Naturally Ripened</h3>
            <p>
              Our coconuts and arecanuts mature naturally under sunlight —
              not artificially processed.
            </p>
          </div>

          <div className="bg-green-100 p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold mb-3">👨‍🌾 Direct From Farmer</h3>
            <p>
              No middlemen. You support a real farmer and get fresh products
              directly from the source.
            </p>
          </div>
        </div>

        <p className="mt-10 text-xl font-semibold text-green-800">
          “We grow what we feed our own family.”
        </p>
      </div>
    </section>
  );
};

export default WhyOrganic;