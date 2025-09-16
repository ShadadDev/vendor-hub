
// src/components/Hero.jsx
import { ShoppingCart, Users, Store } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col-reverse md:flex-row items-center">
        
        {/* Text Content */}
        <div className="w-full md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            VendorHub: Multi-Role E-Commerce Platform
          </h1>
          <p className="text-lg md:text-xl text-gray-200">
            Seamlessly connect Vendors, Influencers, Affiliators, Customers, and Admins.
            Manage products, campaigns, commissions, and sales—all in one platform.
          </p>
          <div className="flex space-x-4">
            <a
              href="/signup"
              className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition"
            >
              Get Started
            </a>
            <a
              href="/learn-more"
              className="px-6 py-3 border border-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition"
            >
              Learn More
            </a>
          </div>

          {/* Role Highlights */}
          <div className="flex flex-wrap gap-4 mt-6">
            <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg">
              <Store className="w-5 h-5" />
              <span>Vendors</span>
            </div>
            <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg">
              <Users className="w-5 h-5" />
              <span>Influencers</span>
            </div>
            <div className="flex items-center space-x-2 bg-white bg-opacity-20 px-4 py-2 rounded-lg">
              <ShoppingCart className="w-5 h-5" />
              <span>Customers</span>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="w-full md:w-1/2 mb-10 md:mb-0 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1606813902874-1b80e6f6a18e?auto=format&fit=crop&w=800&q=80"
            alt="E-commerce illustration"
            className="rounded-3xl shadow-xl w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
}
