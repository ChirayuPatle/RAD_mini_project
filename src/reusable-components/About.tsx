import React from "react"
import { Pizza, UtensilsCrossed, Leaf } from "lucide-react"

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white text-gray-800">
      {/* Hero Section */}
      <section className="text-center py-16 px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">
          About Pizza Hut
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          Serving hot, cheesy, and freshly baked pizzas since day one 🍕.
          We blend authentic recipes with a modern twist to bring you the best
          pizza experience.
        </p>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
          <Pizza className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Authentic Pizzas</h2>
          <p className="text-gray-600">
            Handcrafted with fresh dough, rich sauces, and premium toppings.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
          <UtensilsCrossed className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Family Friendly</h2>
          <p className="text-gray-600">
            A perfect place to enjoy meals with family and friends.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-lg transition">
          <Leaf className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Fresh Ingredients</h2>
          <p className="text-gray-600">
            We use only the freshest veggies, cheeses, and meats for every pizza.
          </p>
        </div>
      </section>

      {/* Footer Section */}
      <section className="text-center py-10 bg-red-600 text-white">
        <h3 className="text-2xl font-semibold mb-2">Our Promise</h3>
        <p className="max-w-2xl mx-auto">
          At Pizza Hut, we’re passionate about creating moments of joy with
          every bite. Whether dining in or ordering online, we guarantee flavor
          and freshness in every pizza.
        </p>
      </section>
    </div>
  )
}

export default About
