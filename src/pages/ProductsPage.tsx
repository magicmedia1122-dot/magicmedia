import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Package, 
  Search, 
  Filter, 
  Star, 
  ShoppingCart,
  Eye,
  Heart,
  Truck,
  Shield,
  Leaf
} from 'lucide-react'

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'corrugated', name: 'Corrugated Boxes' },
    { id: 'custom', name: 'Custom Packaging' },
    { id: 'shipping', name: 'Shipping Supplies' },
    { id: 'protective', name: 'Protective Materials' },
    { id: 'eco-friendly', name: 'Eco-Friendly' }
  ]

  const products = [
    {
      id: 1,
      name: 'Heavy Duty Corrugated Box',
      category: 'corrugated',
      price: 'Rs. 150',
      image: '/api/placeholder/300/200',
      rating: 4.8,
      reviews: 24,
      features: ['Water Resistant', 'Custom Sizes', 'Bulk Available'],
      description: 'Premium quality corrugated boxes perfect for shipping and storage.'
    },
    {
      id: 2,
      name: 'Custom Branded Packaging',
      category: 'custom',
      price: 'Rs. 500',
      image: '/api/placeholder/300/200',
      rating: 4.9,
      reviews: 18,
      features: ['Custom Design', 'Brand Printing', 'Premium Quality'],
      description: 'Personalized packaging solutions that enhance your brand identity.'
    },
    {
      id: 3,
      name: 'Bubble Wrap Rolls',
      category: 'protective',
      price: 'Rs. 200',
      image: '/api/placeholder/300/200',
      rating: 4.7,
      reviews: 32,
      features: ['Shock Absorption', 'Multiple Sizes', 'Cost Effective'],
      description: 'High-quality bubble wrap for maximum product protection.'
    },
    {
      id: 4,
      name: 'Eco-Friendly Mailer Boxes',
      category: 'eco-friendly',
      price: 'Rs. 300',
      image: '/api/placeholder/300/200',
      rating: 4.9,
      reviews: 15,
      features: ['Biodegradable', 'Recyclable', 'Sustainable'],
      description: 'Environmentally conscious packaging that doesn\'t compromise on quality.'
    },
    {
      id: 5,
      name: 'Shipping Labels & Tapes',
      category: 'shipping',
      price: 'Rs. 50',
      image: '/api/placeholder/300/200',
      rating: 4.6,
      reviews: 28,
      features: ['Weather Resistant', 'Easy Application', 'Bulk Orders'],
      description: 'Professional shipping supplies for secure package handling.'
    },
    {
      id: 6,
      name: 'Custom Display Boxes',
      category: 'custom',
      price: 'Rs. 400',
      image: '/api/placeholder/300/200',
      rating: 4.8,
      reviews: 22,
      features: ['Retail Ready', 'Custom Sizes', 'Premium Finish'],
      description: 'Eye-catching display boxes perfect for retail environments.'
    }
  ]

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-br from-magic-pink via-magic-blue to-magic-orange text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Our Products
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Discover our comprehensive range of packaging solutions designed to meet 
              your every need, from basic shipping to premium custom designs.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filters and Search */}
        <div className="bg-gray-100 rounded-lg shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group hover:scale-105 transition-transform duration-300"
            >
              {/* Product Image */}
              <div className="relative mb-4">
                <div className="aspect-w-16 aspect-h-12 bg-gray-200 rounded-lg overflow-hidden">
                  <div className="w-full h-48 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                    <Package className="h-16 w-16 text-primary-600" />
                  </div>
                </div>
                <div className="absolute top-2 right-2 flex space-x-1">
                  <button className="p-2 bg-gray-100 rounded-full shadow-md hover:bg-gray-200 transition-colors">
                    <Heart className="h-4 w-4 text-gray-600" />
                  </button>
                  <button className="p-2 bg-gray-100 rounded-full shadow-md hover:bg-gray-200 transition-colors">
                    <Eye className="h-4 w-4 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-primary-600 font-medium capitalize">
                    {categories.find(cat => cat.id === product.category)?.name}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                    <span className="text-sm text-gray-500">({product.reviews})</span>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                  {product.name}
                </h3>

                <p className="text-gray-600 text-sm">
                  {product.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-1">
                  {product.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Price and Actions */}
                <div className="flex items-center justify-between pt-4">
                  <div className="text-2xl font-bold text-primary-600">
                    {product.price}
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 border border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors">
                      <ShoppingCart className="h-5 w-5" />
                    </button>
                    <button className="btn-primary text-sm px-4 py-2">
                      Get Quote
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </div>
        )}

        {/* Features Section */}
        <div className="mt-20 bg-gray-100 rounded-xl shadow-lg p-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Choose Our Products?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We ensure every product meets the highest standards of quality, sustainability, and performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Assured</h3>
              <p className="text-gray-600">
                Every product undergoes rigorous testing to ensure maximum protection and durability.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Quick turnaround times with reliable shipping across Pakistan and international markets.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Eco-Friendly</h3>
              <p className="text-gray-600">
                Sustainable packaging options that protect your products while caring for the environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsPage
