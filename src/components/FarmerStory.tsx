import React from "react";
import farmer from "../assets/farmer.jpg";

const FarmerStory: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        
        <img
          src={farmer}
          alt="Farmer Ajay Shanbog"
          className="rounded-xl shadow-lg"
        />

        <div>
          <h2 className="text-4xl font-bold text-green-900 mb-6">
            Meet The Farmer 👨‍🌾
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            My name is Ajay Shanbog. Our family has been farming in Karnataka
            for generations. For us, farming is not just business — it is
            responsibility.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            We grow coconuts and arecanuts using completely natural methods.
            No harmful chemicals. No shortcuts. Only patience and care.
          </p>

          <p className="text-xl font-semibold text-green-800">
            "We grow what we feed our own family."
          </p>
        </div>

      </div>
    </section>
  );
};

export default FarmerStory;