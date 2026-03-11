import React from "react";

const Testimonials: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-green-900 mb-10">
          What Our Customers Say ⭐
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-green-50 p-6 rounded-2xl shadow-md">
            <p className="mb-4">
              "Very fresh coconuts. The taste is natural and sweet. Will order again!"
            </p>
            <h4 className="font-semibold text-green-800">
              – Ramesh, Bangalore
            </h4>
          </div>

          <div className="bg-green-50 p-6 rounded-2xl shadow-md">
            <p className="mb-4">
              "Direct from farmer quality. You can really feel the difference."
            </p>
            <h4 className="font-semibold text-green-800">
              – Kavya, Tumkur
            </h4>
          </div>

          <div className="bg-green-50 p-6 rounded-2xl shadow-md">
            <p className="mb-4">
              "Safe for family and kids. Happy to support local organic farming."
            </p>
            <h4 className="font-semibold text-green-800">
              – Manjunath, Mysore
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;