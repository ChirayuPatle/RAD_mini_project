import React from "react"
import { NavLink } from "react-router-dom"
import {
  Pizza,
  Home,
  Info,
  Phone,
  ShoppingCart,
} from "lucide-react"

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-red-600 text-white shadow-md">
      <div className="flex items-center gap-2 text-2xl font-bold">
        <Pizza className="w-8 h-8" />
        <span>Pizza Hut</span>
      </div>

      <nav className="flex gap-6">
        <NavLink
          to="/"
          className={({ isActive }: { isActive: boolean }) =>
            `flex items-center gap-2 text-lg font-semibold transition-colors ${
              isActive ? "text-yellow-300" : "text-white hover:text-yellow-200"
            }`
          }
        >
          <Home className="w-5 h-5" />
          Home
        </NavLink>

        <NavLink
          to="about"
          className={({ isActive }: { isActive: boolean }) =>
            `flex items-center gap-2 text-lg font-semibold transition-colors ${
              isActive ? "text-yellow-300" : "text-white hover:text-yellow-200"
            }`
          }
        >
          <Info className="w-5 h-5" />
          About
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }: { isActive: boolean }) =>
            `flex items-center gap-2 text-lg font-semibold transition-colors ${
              isActive ? "text-yellow-300" : "text-white hover:text-yellow-200"
            }`
          }
        >
          <Phone className="w-5 h-5" />
          Contact
        </NavLink>
      </nav>

      <div>
        <NavLink
          to="/cart"
          className={({ isActive }: { isActive: boolean }) =>
            `flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
              isActive
                ? "bg-yellow-400 text-black"
                : "bg-yellow-300 text-black hover:bg-yellow-400"
            }`
          }
        >
          <ShoppingCart className="w-5 h-5" />
          Cart
        </NavLink>
      </div>
    </header>
  )
}

export default Header
