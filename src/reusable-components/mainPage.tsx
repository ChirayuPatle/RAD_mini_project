import React, { useState } from "react"
import { ShoppingCart } from "lucide-react"

interface Pizza {
  id: number
  name: string
  description: string
  price: number
  image: string
}

const Menu: React.FC = () => {
  const [pizzas] = useState<Pizza[]>([
    {
      id: 1,
      name: "Margherita",
      description: "Classic delight with 100% real mozzarella cheese",
      price: 299,
      image: "https://images.dominos.co.in/new_margherita_2502.jpg",
    },
    {
      id: 2,
      name: "Farmhouse",
      description: "Delightful combination of onion, capsicum, tomato & mushroom",
      price: 399,
      image: "https://images.dominos.co.in/farmhouse.png",
    },
    {
      id: 3,
      name: "Pepperoni",
      description: "Loaded with pepperoni & cheese for a meaty treat",
      price: 499,
      image: "https://images.dominos.co.in/Pepperoni.png",
    },
    {
      id: 4,
      name: "Veggie Paradise",
      description: "Golden corn, black olives, capsicum & red paprika",
      price: 379,
      image: "https://images.dominos.co.in/veg_paradise.png",
    },
  ])

  const addToCart = (pizza: Pizza) => {
    alert(`${pizza.name} added to cart 🛒`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white px-6 py-12">
      <h1 className="text-4xl font-bold text-red-600 mb-10 text-center">
        Our Pizzas 🍕
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {pizzas.map((pizza) => (
          <div
            key={pizza.id}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-4 flex flex-col"
          >
            <img
              src={pizza.image}
              alt={pizza.name}
              className="rounded-lg w-full h-48 object-cover mb-4"
            />
            <h2 className="text-2xl font-semibold text-gray-800">
              {pizza.name}
            </h2>
            <p className="text-gray-600 text-sm mb-3">{pizza.description}</p>
            <p className="text-lg font-bold text-red-600 mb-4">
              ₹{pizza.price}
            </p>
            <button
              onClick={() => addToCart(pizza)}
              className="mt-auto flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Menu
