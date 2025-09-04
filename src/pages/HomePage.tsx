import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Package, 
  Truck, 
  Shield, 
  Leaf, 
  Star, 
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  Clock
} from 'lucide-react'
import HeroLogo from '../components/HeroLogo'

const HomePage = () => {
  const features = [
    {
      icon: Package,
      title: 'Custom Packaging',
      description: 'Tailored packaging solutions designed specifically for your products and brand requirements.'
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Quick turnaround times with reliable shipping across Pakistan and international markets.'
    },
    {
      icon: Shield,
      title: 'Quality Assurance',
      description: 'Rigorous quality control processes ensuring every package meets the highest standards.'
    },
    {
      icon: Leaf,
      title: 'Eco-Friendly',
      description: 'Sustainable packaging options that protect your products while caring for the environment.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '10K+', label: 'Packages Delivered' },
    { number: '5+', label: 'Years Experience' },
    { number: '99%', label: 'Customer Satisfaction' }
  ]

  const testimonials = [
    {
      name: 'Ahmed Khan',
      company: 'TechCorp Pakistan',
      content: 'MagicMedia delivered exceptional packaging solutions for our electronics. The quality and attention to detail exceeded our expectations.',
      rating: 5
    },
    {
      name: 'Sarah Ahmed',
      company: 'Fashion Forward',
      content: 'Their eco-friendly packaging options helped us align with our sustainability goals while maintaining product protection.',
      rating: 5
    },
    {
      name: 'Muhammad Ali',
      company: 'Food Distributors Ltd',
      content: 'Fast delivery and reliable packaging that keeps our food products fresh during transit. Highly recommended!',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-magic-pink via-magic-blue to-magic-orange text-white py-32 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/10"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
                            <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium"
                >
                  <Star className="h-4 w-4 mr-2 fill-yellow-400 text-yellow-400" />
                  Premium Quality Guaranteed
                </motion.div>
                
                <h1 className="text-6xl lg:text-7xl font-black leading-tight">
                  <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                    Premium
                  </span>
                  <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    Packaging
                  </span>
                  <span className="block text-white/90 text-5xl lg:text-6xl font-bold">
                    Solutions
                  </span>
                </h1>
                
                <p className="text-xl text-white/90 leading-relaxed max-w-2xl">
                  Transform your products with our innovative packaging solutions.
                  From custom designs to eco-friendly materials, we deliver excellence
                  that protects your brand and delights your customers.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link to="/quote" className="group relative inline-flex items-center px-8 py-4 bg-white text-magic-blue font-bold rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden">
                    <span className="relative z-10 flex items-center space-x-2">
                      <span>Get Free Quote</span>
                      <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-magic-pink to-magic-orange opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link to="/products" className="group relative inline-flex items-center px-8 py-4 border-2 border-white/50 text-white font-bold rounded-full backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
                    <span className="relative z-10">View Products</span>
                    <div className="absolute inset-0 bg-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex flex-col items-center space-y-8"
            >
              {/* Hero Logo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="relative"
              >
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
                  <HeroLogo size="xl" />
                </div>
                <div className="absolute -inset-4 bg-gradient-to-r from-magic-pink/20 to-magic-orange/20 rounded-3xl blur-xl"></div>
              </motion.div>
              
              {/* Stats */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 w-full shadow-xl">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      className="text-center group"
                    >
                      <div className="text-4xl font-black text-white group-hover:scale-110 transition-transform duration-300">
                        {stat.number}
                      </div>
                      <div className="text-white/80 text-sm font-medium mt-1">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 right-20 w-64 h-64 bg-magic-pink/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-magic-blue/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-magic-pink/10 to-magic-orange/10 rounded-full text-magic-blue font-semibold mb-6"
            >
              <Award className="h-5 w-5 mr-2" />
              Why Choose Magic Media?
            </motion.div>
            
            <h2 className="text-5xl lg:text-6xl font-black text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-magic-pink via-magic-blue to-magic-orange bg-clip-text text-transparent">
                Excellence
              </span>
              <span className="block text-gray-800">in Every Package</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We combine cutting-edge technology with sustainable practices to deliver 
              packaging solutions that exceed expectations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-magic-pink/20 group-hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-magic-pink/5 to-magic-blue/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10">
                    <div className="bg-gradient-to-br from-magic-pink to-magic-blue w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                      <feature.icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-magic-blue transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.company}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-magic-green via-magic-blue to-magic-orange text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">
              Ready to Transform Your Packaging?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Get a free quote today and discover how our packaging solutions 
              can elevate your brand and protect your products.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/quote" className="bg-white text-magic-blue hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl flex items-center justify-center">
                Get Free Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/contact" className="border-2 border-white text-white hover:bg-white hover:text-magic-blue font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
