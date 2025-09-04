import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'
import Logo from './Logo'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Logo size="md" />
              <span className="text-2xl font-bold bg-gradient-to-r from-magic-pink via-magic-blue to-magic-orange bg-clip-text text-transparent">
                Magic Media
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted partner for premium packaging solutions. We deliver innovative, 
              sustainable, and cost-effective packaging that protects your products and 
              enhances your brand.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-magic-pink transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-magic-blue transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-magic-green transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-magic-orange transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-magic-pink transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-300 hover:text-magic-blue transition-colors text-sm">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-magic-green transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-magic-orange transition-colors text-sm">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/quote" className="text-gray-300 hover:text-magic-pink transition-colors text-sm">
                  Get Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Our Products</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-magic-blue transition-colors text-sm">
                  Corrugated Boxes
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-magic-green transition-colors text-sm">
                  Custom Packaging
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-magic-orange transition-colors text-sm">
                  Shipping Supplies
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-magic-pink transition-colors text-sm">
                  Protective Materials
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-magic-blue transition-colors text-sm">
                  Eco-Friendly Options
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-magic-green mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm">
                    123 Industrial Area<br />
                    Karachi, Pakistan 75000
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-magic-blue" />
                <p className="text-gray-300 text-sm">+92 300 1234567</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-magic-orange" />
                <p className="text-gray-300 text-sm">info@magicmedia.pk</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 MagicMedia. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-magic-pink transition-colors text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-magic-blue transition-colors text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-magic-green transition-colors text-sm">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
