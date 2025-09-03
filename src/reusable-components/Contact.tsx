import React from "react"
import { Phone, Mail, MapPin } from "lucide-react"

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 to-white text-gray-800">
      <section className="text-center py-16 px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-red-600 mb-4">
          Contact Us
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600">
          We’d love to hear from you! Whether it’s feedback, questions, or
          just craving pizza talk 🍕 — reach out to us anytime.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto px-6 py-12">
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <Phone className="w-8 h-8 text-red-500" />
            <div>
              <h3 className="text-lg font-semibold">Phone</h3>
              <p className="text-gray-600">+91 98765 43210</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Mail className="w-8 h-8 text-red-500" />
            <div>
              <h3 className="text-lg font-semibold">Email</h3>
              <p className="text-gray-600">support@pizzahut.com</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MapPin className="w-8 h-8 text-red-500" />
            <div>
              <h3 className="text-lg font-semibold">Address</h3>
              <p className="text-gray-600">123 Pizza Street, Nagpur, India</p>
            </div>
          </div>
        </div>

        <form className="bg-white rounded-2xl shadow-md p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Message</label>
            <textarea
              placeholder="Write your message..."
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400 outline-none h-28"
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white font-semibold py-2 rounded-lg hover:bg-red-700 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  )
}

export default Contact
