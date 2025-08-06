import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone, MapPin, Clock, Shield, Star, CheckCircle, Droplets, Zap, Award } from 'lucide-react'

const HomePage = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [showPhonePopup, setShowPhonePopup] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Special Request Banner - Under Header */}
        <div className="absolute top-17 left-0 right-0 border-b backdrop-blur-sm z-30" style={{background: '#ff8000'}}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5">
            <div className="flex items-center justify-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                <div className="text-white font-bold text-sm">24/7 Emergency & Special Requests</div>
                <div className="text-red-200 text-sm">Available anytime</div>
              </div>
              <button 
                onClick={() => setShowPhonePopup(true)}
                className="px-4 py-1 text-white font-bold text-sm rounded-lg transition-all duration-300" style={{background: '#cc6600'}}>
                Call Now
              </button>
            </div>
          </div>
        </div>
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/80 to-slate-800/90"></div>
         <div className="absolute inset-0 opacity-20">
           <div className="w-full h-full" style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
           }}></div>
         </div>

      {/* Phone Number Popup */}
      {showPhonePopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-lg p-6 shadow-xl max-w-sm mx-4">
            <div className="text-center">
              <div className="text-gray-800 font-bold text-lg mb-2">Call WashNinjas</div>
              <div className="text-blue-600 font-bold text-2xl mb-6">(123) 456-7890</div>
              <button 
                onClick={() => setShowPhonePopup(false)}
                className="w-full px-6 py-3 bg-red-800 text-white font-bold rounded-lg hover:bg-red-900 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-8">
              <Droplets className="w-4 h-4 mr-2" />
              Professional Pressure Washing
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-tight">
              PRESSURE
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent italic">
                WASHING
              </span>
              <br />
              <span className="text-4xl md:text-5xl lg:text-6xl text-gray-300">EXPERTS</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Transform your property with professional pressure washing services. 
              <span className="text-blue-400 font-semibold"> Clean, fast, guaranteed results.</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link 
                to="/schedule"
                className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-lg rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/25"
              >
                <span className="relative z-10 flex items-center">
                  GET FREE QUOTE
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-rose-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              
              <a 
                href="tel:+11234567890"
                className="group px-8 py-4 border-2 border-blue-400 text-blue-400 font-bold text-lg rounded-xl hover:bg-blue-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="inline mr-2 h-5 w-5" />
                (123) 456-7890
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-blue-400" />
                <span className="text-sm font-medium">Licensed & Insured</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="text-sm font-medium">5.0 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-green-400" />
                <span className="text-sm font-medium">Same Day Service</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-pink-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '2500+', label: 'Properties Cleaned', icon: Shield },
              { number: '15+', label: 'Years Experience', icon: Award },
              { number: '100%', label: 'Satisfaction Rate', icon: CheckCircle },
              { number: '24/7', label: 'Emergency Service', icon: Droplets }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-blue-400" />
                </div>
                <div className="text-3xl md:text-4xl font-black text-white mb-2">{stat.number}</div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gradient-to-b from-slate-800/50 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              OUR <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent italic">SERVICES</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Professional pressure washing solutions for every surface and situation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                title: 'House Washing',
                description: 'Complete exterior house cleaning with soft wash techniques',
                features: ['Siding Cleaning', 'Window Washing', 'Gutter Cleaning'],
                icon: '🏠'
              },
              {
                title: 'Driveway Cleaning',
                description: 'Remove oil stains, dirt, and grime from concrete surfaces',
                features: ['Oil Stain Removal', 'Concrete Sealing', 'Surface Restoration'],
                icon: '🚗'
              }
            ].map((service, index) => (
              <div key={index} className="group relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="text-4xl mb-4">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-300 mb-6">{service.description}</p>
                  
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-400">
                        <CheckCircle className="w-4 h-4 text-blue-400 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="text-center">
                    <Link 
                      to="/schedule"
                      className="w-full inline-block px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-lg rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105"
                    >
                      BOOK NOW
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              WHAT OUR <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent italic">CLIENTS</span> SAY
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Cordelia Blackwood',
                role: 'Homeowner',
                content: 'Incredible results! My house looks brand new after their pressure washing service. Professional team and fair pricing.',
                rating: 5
              },
              {
                name: 'Jasper Whitmore',
                role: 'Business Owner',
                content: 'They transformed our commercial building. The difference is night and day. Highly recommend for any business.',
                rating: 5
              },
              {
                name: 'Vivienne Sterling',
                role: 'Property Manager',
                content: 'Reliable, efficient, and thorough. They\'ve been maintaining our properties for years with excellent results.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-300 mb-6 italic">"{testimonial.content}"</p>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-r from-blue-900 via-slate-900 to-blue-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            READY TO <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent italic">TRANSFORM</span>
            <br />YOUR PROPERTY?
          </h2>
          
          <p className="text-xl text-gray-300 mb-12">
            Get your free quote today and see the difference professional pressure washing makes
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              to="/schedule"
              className="group px-10 py-5 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-xl rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/25"
            >
              <span className="flex items-center justify-center">
                Schedule Free Quote
                <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            
            <a 
              href="tel:+11234567890"
              className="px-10 py-5 border-2 border-blue-400 text-blue-400 font-bold text-xl rounded-xl hover:bg-blue-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-105"
            >
              <Phone className="inline mr-2 h-6 w-6" />
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

