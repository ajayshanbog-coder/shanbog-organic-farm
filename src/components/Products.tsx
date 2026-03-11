import React from "react";
import coconut from "../assets/coconut.jpg";
import arecanut from "../assets/arecanut.jpg";

const Products: React.FC = () => {
    return (
        <section
            id="products"
            className="py-16 bg-gradient-to-b from-green-50 to-green-100"
        >
            <div className="max-w-6xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold text-green-900 mb-10">
                    Our Products
                </h2>

                <div className="grid md:grid-cols-2 gap-10">
                    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                        <img
                            src={coconut}
                            alt="Organic Coconut from Shanbog Farm"
                            className="rounded-lg mb-4 w-full max-h-80 object-contain"
                        />
                        <h3 className="text-2xl font-semibold mb-2">
                            Organic Coconut
                        </h3>
                        <p className="mb-4">Fresh, naturally grown coconuts.</p>
                        <p className="font-bold text-green-700">₹ ___ per piece</p>
                        <a
                            href="https://wa.me/919380486370?text=Hi%20I%20want%20to%20order%20Organic%20Coconut%20from%20Shanbog%20Organic%20Farms"
                            target="_blank"
                            className="mt-4 inline-block bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition"
                        >
                            Order on WhatsApp
                        </a>
                    </div>

                    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl hover:-translate-y-2 transition duration-300">
                        <img
                            src={arecanut}
                            alt="Organic Arecanut"
                            className="rounded-lg mb-4 w-full max-h-80 object-contain"
                        />
                        <h3 className="text-2xl font-semibold mb-2">
                            Organic Arecanut
                        </h3>
                        <p className="mb-4">Premium quality arecanut.</p>
                        <p className="font-bold text-green-700">₹ ___ per kg</p>
                        <a
                            href="https://wa.me/917259950801?text=Hi%20I%20want%20to%20order%20Organic%20Arecanut%20from%20Shanbog%20Organic%20Farms"
                            target="_blank"
                            className="mt-4 inline-block bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition"
                        >
                            Order on WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Products;