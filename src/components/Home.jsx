// Home.jsx
import React from 'react';

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
              Multi-Role E-Commerce Platform for <span className="text-blue-600">Developers</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600">
              Vendor Hub is a comprehensive e-commerce solution supporting Vendors, Influencers, 
              Affiliates, Customers, and Admin Partners with robust architecture and secure workflows.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300">
                Start Building
              </button>
              <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition duration-300">
                View Documentation
              </button>
            </div>
          </div>
          <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* E-commerce Dashboard Illustration */}
              <div className="bg-white rounded-xl shadow-xl overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 text-white text-center">
                  <h3 className="font-semibold">VendorHub Dashboard</h3>
                </div>
                
                <div className="p-4">
                  {/* Stats Row */}
                  <div className="flex justify-between mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">$12.5K</div>
                      <div className="text-xs text-gray-500">Revenue</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">128</div>
                      <div className="text-xs text-gray-500">Orders</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">96%</div>
                      <div className="text-xs text-gray-500">Satisfaction</div>
                    </div>
                  </div>
                  
                  {/* Chart Area */}
                  <div className="bg-gray-100 rounded-lg p-3 mb-4">
                    <div className="flex items-end justify-between h-24">
                      <div className="flex flex-col items-center">
                        <div className="w-6 bg-blue-400 rounded-t h-16"></div>
                        <span className="text-xs mt-1 text-gray-500">Mon</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-6 bg-blue-400 rounded-t h-10"></div>
                        <span className="text-xs mt-1 text-gray-500">Tue</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-6 bg-blue-400 rounded-t h-20"></div>
                        <span className="text-xs mt-1 text-gray-500">Wed</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-6 bg-blue-600 rounded-t h-24"></div>
                        <span className="text-xs mt-1 text-gray-500">Thu</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-6 bg-blue-400 rounded-t h-14"></div>
                        <span className="text-xs mt-1 text-gray-500">Fri</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-6 bg-blue-400 rounded-t h-8"></div>
                        <span className="text-xs mt-1 text-gray-500">Sat</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <div className="w-6 bg-blue-400 rounded-t h-12"></div>
                        <span className="text-xs mt-1 text-gray-500">Sun</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Recent Activity */}
                  <div className="border-t pt-3">
                    <h4 className="font-semibold text-sm mb-2">Recent Activity</h4>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        <span>New order #3245</span>
                        <span className="ml-auto text-gray-500">2m ago</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                        <span>New vendor registered</span>
                        <span className="ml-auto text-gray-500">15m ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-yellow-100 rounded-lg p-2 shadow-lg w-20">
                <div className="text-center">
                  <div className="text-lg font-bold text-yellow-700">+24%</div>
                  <div className="text-xs text-yellow-600">Sales</div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-green-100 rounded-lg p-2 shadow-lg w-20">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-700">+18%</div>
                  <div className="text-xs text-green-600">Traffic</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="roles" className="bg-white py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Supported Roles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Vendor Card */}
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Vendors</h3>
              <p className="text-gray-600">Sell products with integrated inventory, order, and payment management.</p>
            </div>

            {/* Influencer Card */}
            <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Influencers</h3>
              <p className="text-gray-600">Promote products and earn commissions through dedicated tracking links.</p>
            </div>

            {/* Affiliate Card */}
            <div className="bg-green-50 p-6 rounded-xl border border-green-100 transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Affiliates</h3>
              <p className="text-gray-600">Drive sales through referral programs with transparent commission tracking.</p>
            </div>

            {/* Customer Card */}
            <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100 transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Customers</h3>
              <p className="text-gray-600">Enjoy seamless shopping experience with personalized recommendations.</p>
            </div>

            {/* Admin Card */}
            <div className="bg-red-50 p-6 rounded-xl border border-red-100 transition-transform hover:scale-105">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Admin Partners</h3>
              <p className="text-gray-600">Manage platform operations with comprehensive analytics and controls.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Developer-Focused Features</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">Built with modern architecture and best practices for scalable e-commerce solutions.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-blue-600 text-2xl font-bold mb-2">01</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">RESTful API Architecture</h3>
              <p className="text-gray-600">Well-documented endpoints for all platform interactions with standardized responses.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-blue-600 text-2xl font-bold mb-2">02</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Commission Workflows</h3>
              <p className="text-gray-600">Flexible commission system supporting multiple tiers and payment models.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-blue-600 text-2xl font-bold mb-2">03</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Security First</h3>
              <p className="text-gray-600">Comprehensive threat modeling with built-in mitigations for common attack vectors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Build with Vendor Hub?</h2>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8">
            Join thousands of developers creating next-generation e-commerce experiences with our powerful API and developer tools.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-300">
              View Documentation
            </button>
            <button className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">VendorHub</h3>
              <p className="text-gray-400">The multi-role e-commerce platform built for developers.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Case Studies</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Developers</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Documentation</a></li>
                <li><a href="#" className="hover:text-white">API Reference</a></li>
                <li><a href="#" className="hover:text-white">Guides</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-sm text-gray-400">
            <p>© {new Date().getFullYear()} VendorHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;