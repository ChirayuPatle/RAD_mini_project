import React from "react"
import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from "lucide-react"
import { NavLink } from "react-router-dom"

const Footer: React.FC = () => {
  return (
    <footer className="bg-red-600 text-white mt-12">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-3">🍕 Pizza Hut</h2>
          <p className="text-gray-200">
            Serving delicious pizzas made with love ❤️ since day one.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <NavLink to="/" className="hover:text-yellow-300">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="hover:text-yellow-300">
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="menu" className="hover:text-yellow-300">
                Menu
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="hover:text-yellow-300">
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink to="/cart" className="hover:text-yellow-300">
                Cart
              </NavLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2">
              <Phone className="w-5 h-5" />
              +91 98765 43210
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              support@pizzahut.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              123 Pizza Street, Nagpur, India
            </li>
          </ul>

          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-yellow-300">
              <Facebook className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-yellow-300">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="hover:text-yellow-300">
              <Twitter className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      <div className="bg-red-700 text-center py-4 text-sm text-gray-200">
        © {new Date().getFullYear()} Pizza Hut. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
