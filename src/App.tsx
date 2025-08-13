import React, { useState } from 'react';
import { ShoppingBag, User, Heart, Search, Star, Leaf, MapPin, Clock, Eye } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('shop');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState(0);

  const products = [
    {
      id: 1,
      name: "Eco-Luxe Organic Tee",
      price: 89,
      originalPrice: 120,
      image: "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=500",
      rating: 4.8,
      reviews: 247,
      stock: 8,
      ecoFacts: "Saves 2,700L water vs conventional cotton",
      impact: "Plants 3 trees",
      recentPurchase: "Emma bought this 2min ago"
    },
    {
      id: 2,
      name: "Sustainable Bamboo Hoodie",
      price: 149,
      originalPrice: 199,
      image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=500",
      rating: 4.9,
      reviews: 183,
      stock: 15,
      ecoFacts: "100% biodegradable bamboo fiber",
      impact: "5 trees planted",
      recentPurchase: "Jake bought this 5min ago"
    },
    {
      id: 3,
      name: "Recycled Ocean Jacket",
      price: 229,
      originalPrice: 299,
      image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=500",
      rating: 4.7,
      reviews: 156,
      stock: 3,
      ecoFacts: "Made from 15 recycled ocean bottles",
      impact: "7 trees planted",
      recentPurchase: "Sarah bought this 1min ago"
    }
  ];

  const addToCart = (productId) => {
    setCartItems(prev => prev + 1);
  };

  const ProductCard = ({ product }) => (
    <div className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
      {/* Urgency Badge */}
      {product.stock < 10 && (
        <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold z-10 animate-pulse">
          Only {product.stock} left!
        </div>
      )}
      
      {/* Discount Badge */}
      <div className="absolute top-4 right-4 bg-[#E9B949] text-white px-3 py-1 rounded-full text-xs font-semibold z-10">
        -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
      </div>

      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex space-x-3">
            <button className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors">
              <Eye className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Rating */}
        <div className="flex items-center space-x-1 mb-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className="text-sm text-gray-600">({product.reviews})</span>
        </div>

        <h3 className="font-bold text-lg mb-2 text-gray-800">{product.name}</h3>
        
        {/* Pricing */}
        <div className="flex items-center space-x-2 mb-3">
          <span className="text-2xl font-bold text-[#2A5C94]">${product.price}</span>
          <span className="text-lg text-gray-500 line-through">${product.originalPrice}</span>
        </div>

        {/* Eco Facts */}
        <div className="bg-green-50 rounded-lg p-3 mb-4">
          <div className="flex items-center space-x-2 mb-1">
            <Leaf className="w-4 h-4 text-green-600" />
            <span className="text-xs font-semibold text-green-800">ECO-IMPACT</span>
          </div>
          <p className="text-xs text-green-700">{product.ecoFacts}</p>
          <p className="text-xs text-green-700 font-semibold">{product.impact}</p>
        </div>

        {/* Recent Purchase */}
        <div className="text-xs text-gray-500 mb-4 flex items-center space-x-1">
          <Clock className="w-3 h-3" />
          <span>{product.recentPurchase}</span>
        </div>

        <button 
          onClick={() => addToCart(product.id)}
          className="w-full bg-[#2A5C94] text-white py-3 rounded-xl font-semibold hover:bg-[#1e3f6f] transition-colors duration-300 transform hover:scale-[1.02] active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Leaf className="w-8 h-8 text-[#2A5C94]" />
              <span className="text-2xl font-bold text-[#2A5C94] font-montserrat">EcoLux</span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-gray-700 hover:text-[#2A5C94] transition-colors">Shop</a>
              <a href="#" className="text-gray-700 hover:text-[#2A5C94] transition-colors">Story</a>
              <a href="#" className="text-gray-700 hover:text-[#2A5C94] transition-colors">Impact</a>
              <a href="#" className="text-gray-700 hover:text-[#2A5C94] transition-colors">Reviews</a>
            </nav>

            <div className="flex items-center space-x-4">
              <Search className="w-6 h-6 text-gray-600 hover:text-[#2A5C94] cursor-pointer transition-colors" />
              <User className="w-6 h-6 text-gray-600 hover:text-[#2A5C94] cursor-pointer transition-colors" />
              <div className="relative">
                <ShoppingBag className="w-6 h-6 text-gray-600 hover:text-[#2A5C94] cursor-pointer transition-colors" />
                {cartItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#E9B949] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                    {cartItems}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-br from-[#2A5C94] to-[#1e3f6f] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
          <img 
            src="https://images.pexels.com/photos/1040424/pexels-photo-1040424.jpeg?auto=compress&cs=tinysrgb&w=1200" 
            alt="Hero"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight font-montserrat">
              Fashion That
              <span className="block text-[#E9B949]">Heals the Planet</span>
            </h1>
            <p className="text-xl mb-8 text-gray-200">
              Premium sustainable fashion made from organic and recycled materials. 
              Every purchase plants trees and saves our oceans.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-[#E9B949] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#d4a843] transition-colors transform hover:scale-105 active:scale-95">
                Shop Collection
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-[#2A5C94] transition-all transform hover:scale-105 active:scale-95">
                Our Impact
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Dashboard */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4 font-montserrat">Our Collective Impact</h2>
            <p className="text-xl text-gray-600">Together, we're making a difference</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-green-50 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-green-600 mb-2">127,432</h3>
              <p className="text-gray-700 font-semibold">Trees Planted</p>
            </div>
            
            <div className="text-center p-8 bg-blue-50 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-blue-600 mb-2">2.4M</h3>
              <p className="text-gray-700 font-semibold">Ocean Bottles Recycled</p>
            </div>
            
            <div className="text-center p-8 bg-yellow-50 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-yellow-600 mb-2">45,891</h3>
              <p className="text-gray-700 font-semibold">Happy Customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4 font-montserrat">Bestsellers</h2>
            <p className="text-xl text-gray-600">Sustainable fashion that doesn't compromise on style</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6 font-montserrat">
                Behind Every Thread, 
                <span className="text-[#2A5C94]">A Story of Change</span>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                From organic cotton farms to recycled ocean plastic, every piece in our collection 
                tells a story of environmental responsibility and social impact.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#E9B949] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Sustainable Sourcing</h4>
                    <p className="text-gray-600">Organic materials from certified suppliers</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#E9B949] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Ethical Manufacturing</h4>
                    <p className="text-gray-600">Fair wages and safe working conditions</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-[#E9B949] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Environmental Impact</h4>
                    <p className="text-gray-600">Carbon neutral shipping and packaging</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1040424/pexels-photo-1040424.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Our Story"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-[#2A5C94] text-white p-6 rounded-xl shadow-lg">
                <p className="text-3xl font-bold">100%</p>
                <p className="text-sm">Sustainable</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 z-50">
        <div className="flex justify-around items-center">
          <button className="flex flex-col items-center space-y-1 p-2">
            <ShoppingBag className="w-6 h-6 text-[#2A5C94]" />
            <span className="text-xs text-[#2A5C94] font-semibold">Shop</span>
          </button>
          <button className="flex flex-col items-center space-y-1 p-2">
            <Search className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Search</span>
          </button>
          <button className="flex flex-col items-center space-y-1 p-2">
            <Heart className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Wishlist</span>
          </button>
          <button className="flex flex-col items-center space-y-1 p-2 relative">
            <ShoppingBag className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Cart</span>
            {cartItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#E9B949] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-semibold">
                {cartItems}
              </span>
            )}
          </button>
          <button className="flex flex-col items-center space-y-1 p-2">
            <User className="w-6 h-6 text-gray-400" />
            <span className="text-xs text-gray-400">Profile</span>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#2A5C94] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="w-8 h-8 text-[#E9B949]" />
                <span className="text-2xl font-bold font-montserrat">EcoLux</span>
              </div>
              <p className="text-gray-300">
                Sustainable fashion that makes a difference. Join our mission to heal the planet, one garment at a time.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">New Arrivals</a></li>
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">Bestsellers</a></li>
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">Sale</a></li>
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">Gift Cards</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">About</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">Impact Report</a></li>
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-lg mb-4">Support</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">Size Guide</a></li>
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-[#E9B949] transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2024 EcoLux. All rights reserved. Made with 🌱 for a better planet.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;