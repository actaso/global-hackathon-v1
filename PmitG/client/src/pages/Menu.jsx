import React, { useState, useEffect } from 'react'
import { Plus } from 'lucide-react'
import { useCart } from '../context/CartContext'
import axios from 'axios'

const Menu = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { addToCart } = useCart()

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/api/products')
      setProducts(response.data)
    } catch (err) {
      setError('Failed to load products')
      console.error('Error fetching products:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (product) => {
    addToCart(product)
    // You could add a toast notification here
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🍮</div>
          <p className="text-lg text-gray-600">Loading delicious puddings...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-red-600">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Premium Menu
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Each pudding is carefully crafted with the finest ingredients and served with our signature fork 
            for the ultimate dessert experience.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="card group hover:shadow-xl transition-shadow duration-300">
              {/* Product Image Placeholder */}
              <div className="h-64 bg-gradient-to-br from-pudding-100 to-pudding-200 flex items-center justify-center">
                <div className="text-6xl opacity-50">🍮</div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-pudding-600">
                    ${product.price}
                  </span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="btn btn-primary flex items-center space-x-2 group-hover:scale-105 transition-transform duration-200"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
                
                {product.category && (
                  <div className="mt-4">
                    <span className="inline-block bg-pudding-100 text-pudding-800 text-xs px-2 py-1 rounded-full font-medium">
                      {product.category}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🍮</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No products available
            </h3>
            <p className="text-gray-600">
              We're updating our menu. Please check back soon!
            </p>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 text-center bg-white rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Can't Decide?
          </h2>
          <p className="text-gray-600 mb-6">
            Our pudding experts are here to help you choose the perfect dessert for your taste.
          </p>
          <a
            href="/contact"
            className="btn btn-secondary"
          >
            Get Recommendations
          </a>
        </div>
      </div>
    </div>
  )
}

export default Menu
