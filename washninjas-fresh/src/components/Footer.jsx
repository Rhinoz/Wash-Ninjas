import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Droplets, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Schedule', path: '/schedule' }
  ]

  const services = [
    'House Washing',
    'Driveway Cleaning',
    'Deck Cleaning',
    'Roof Cleaning',
    'Window Cleaning'
  ]

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ]

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <img 
                src="/washninja-logo.png" 
                alt="WashNinjas Logo" 
                className="w-12 h-12 object-contain"
              />
              <div>
                <div className="text-xl font-black text-white">
                  WASH<span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">NINJAS</span>
                </div>
                <div className="text-xs text-gray-400 font-medium">Pressure Washing Pros</div>
              </div>
            </Link>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Professional pressure washing services with 15+ years of experience. 
              We transform properties with premium results and exceptional service.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-500/20 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-1 h-1 bg-blue-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to="/services"
                    className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                  >
                    <span className="w-1 h-1 bg-blue-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-white mb-6">Contact Info</h3>
            <div className="space-y-4">
              <a 
                href="tel:+11234567890"
                className="flex items-center text-gray-300 hover:text-blue-400 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center mr-3 group-hover:bg-blue-500/20 transition-colors duration-300">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">(123) 456-7890</div>
                  <div className="text-sm text-gray-400">24/7 Emergency</div>
                </div>
              </a>

              <a 
                href="mailto:info@washninjas.com"
                className="flex items-center text-gray-300 hover:text-blue-400 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center mr-3 group-hover:bg-blue-500/20 transition-colors duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">info@washninjas.com</div>
                  <div className="text-sm text-gray-400">Get a quote</div>
                </div>
              </a>

              <div className="flex items-center text-gray-300">
                <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center mr-3">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">123 Main Street</div>
                  <div className="text-sm text-gray-400">Your City, ST 12345</div>
                </div>
              </div>

              <div className="flex items-center text-gray-300">
                <div className="w-10 h-10 bg-slate-800/50 rounded-lg flex items-center justify-center mr-3">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">Mon-Fri: 7AM-7PM</div>
                  <div className="text-sm text-gray-400">Sat: 8AM-5PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} WashNinjas Pressure Washing Pros. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                Terms of Service
              </a>
              <div className="flex items-center text-gray-400">
                <span className="text-green-400 mr-2">●</span>
                Licensed & Insured
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

