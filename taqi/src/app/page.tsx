// src/app/page.tsx
"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-100 to-white text-gray-900 flex flex-col items-center justify-center px-6 py-12">
      {/* Hero Section */}
      <section className="text-center max-w-4xl">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to <span className="text-gray-700">SteelWorks Company</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Hum provide karte hain high-quality{" "}
          <span className="text-gray-800 font-semibold">Steel Products</span> jo
          construction, industries aur businesses ke liye durable aur reliable
          hain.
        </p>
        <button className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-full font-semibold transition">
          Explore Products
        </button>
      </section>

      {/* Steel Products Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl w-full">
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-700 mb-3">
            Steel Rods
          </h2>
          <p className="text-gray-600">
            Durable steel rods jo construction projects ke liye best choice
            hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-700 mb-3">
            Steel Sheets
          </h2>
          <p className="text-gray-600">
            High-quality steel sheets jo industries aur machinery ke liye
            suitable hain.
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-700 mb-3">
            Custom Steel
          </h2>
          <p className="text-gray-600">
            Customized steel products jo aapke business needs ke mutabiq
            design kiye jate hain.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} SteelWorks Company. All rights reserved.
      </footer>
    </main>
  );
};

export default Home;
