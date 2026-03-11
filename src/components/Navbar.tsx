import React from "react";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-green-900 text-white p-4 fixed w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Shanbog Organic Farms</h1>
        <div className="space-x-6 hidden md:flex">
          <a href="#about" className="hover:text-green-300">About</a>
          <a href="#products" className="hover:text-green-300">Products</a>
          <a href="#organic" className="hover:text-green-300">Why Organic?</a>
          <a href="#contact" className="hover:text-green-300">Order</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;