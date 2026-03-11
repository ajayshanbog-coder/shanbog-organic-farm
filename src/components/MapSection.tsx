import React from "react";

const MapSection: React.FC = () => {
    return (
        <section className="py-20 bg-green-50">
            <div className="max-w-6xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-bold text-green-900 mb-10">
                    Visit Our Farm 📍
                </h2>

                <div className="rounded-2xl overflow-hidden shadow-lg">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15502.876676407217!2d76.04741018361518!3d13.735444786472613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbaf33a181773a1%3A0x728540df2eed1921!2sshree%20guru%20krupa%20provision%20store!5e0!3m2!1sen!2sin!4v1773252545150!5m2!1sen!2sin"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                    ></iframe>
                </div>
            </div>
        </section>
    );
};

export default MapSection;