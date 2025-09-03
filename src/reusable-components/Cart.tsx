import React, { useState } from "react"
import { Trash2, Plus, Minus } from "lucide-react"

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
}

const Cart: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([
    { id: 1, name: "Margherita Pizza", price: 299, quantity: 1 },
    { id: 2, name: "Farmhouse Pizza", price: 399, quantity: 2 },
    { id: 3, name: "Pepperoni Pizza", price: 499, quantity: 1 },
  ])

  const increaseQty = (id: number) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    )
  }

  const decreaseQty = (id: number) => {
    setCart(
      cart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    )
  }

  const removeItem = (id: number) => {
    setCart(cart.filter((item) => item.id !== id))
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white px-6 py-12">
      <h1 className="text-4xl font-bold text-red-600 mb-8 text-center">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-center text-lg text-gray-600">
          Your cart is empty 🛒
        </p>
      ) : (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-6">
          <ul className="divide-y divide-gray-200">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center py-4"
              >
                <div>
                  <h3 className="text-xl font-semibold">{item.name}</h3>
                  <p className="text-gray-600">₹{item.price}</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-lg font-bold">{item.quantity}</span>
                  <button
                    onClick={() => increaseQty(item.id)}
                    className="p-2 bg-gray-200 rounded-full hover:bg-gray-300"
                  >
                    <Plus className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-4 p-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex justify-between items-center mt-6 pt-4 border-t">
            <h2 className="text-2xl font-bold">Total: ₹{total}</h2>
            <button className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
