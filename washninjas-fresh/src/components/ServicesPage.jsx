import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle, Droplets, Home, Car, Building, Clock, Zap } from 'lucide-react'
import { useState } from 'react'

const ServicesPage = () => {
  const [showPhonePopup, setShowPhonePopup] = useState(false)
  const services = [
    {
      id: 'house-washing',
      title: 'House Washing',
      subtitle: 'Complete Exterior Cleaning',
      description: 'Professional soft wash and pressure washing services for your home exterior.',
      duration: '2-4 hours',
      icon: Home,
      features: [
        'Siding Cleaning',
        'Window Washing',
        'Gutter Cleaning',
        'Roof Cleaning',
        'Deck & Patio Cleaning',
        'Driveway Cleaning'
      ],
      popular: true
    },
    {
      id: 'driveway-cleaning',
      title: 'Driveway & Concrete Cleaning',
      subtitle: 'Surface Restoration',
      description: 'Remove oil stains, dirt, and grime from concrete and asphalt surfaces.',
      duration: '1-3 hours',
      icon: Car,
      features: [
        'Oil Stain Removal',
        'Concrete Sealing',
        'Surface Restoration',
        'Walkway Cleaning',
        'Patio Cleaning',
        'Garage Floor Cleaning'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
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
                className="px-4 py-1 text-white font-bold text-sm rounded-lg transition-all duration-300" style={{background: "#cc6600"}}
              >
                Call Now
              </button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/80 to-slate-800/90"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-8">
            <Droplets className="w-4 h-4 mr-2" />
            Professional Pressure Washing
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            OUR
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent italic">
              SERVICES
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Professional pressure washing solutions for every surface and situation
          </p>

          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
            <div className="flex items-center space-x-2">
              <Droplets className="h-5 w-5 text-blue-400" />
              <span className="text-sm font-medium">Licensed & Insured</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-yellow-400" />
              <span className="text-sm font-medium">Same Day Service</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-blue-400" />
              <span className="text-sm font-medium">Free Estimates</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <div key={service.id} className="group relative">
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      MOST POPULAR
                    </div>
                  </div>
                )}
                
                <div className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-500 hover:transform hover:scale-105 h-full">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10">
                    {/* Service Icon */}
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                      <service.icon className="w-8 h-8 text-blue-400" />
                    </div>

                    {/* Service Info */}
                    <h3 className="text-2xl font-black text-white mb-2">{service.title}</h3>
                    <p className="text-blue-400 font-semibold mb-4">{service.subtitle}</p>
                    <p className="text-gray-300 mb-6">{service.description}</p>

                    {/* Features */}
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-300">
                          <CheckCircle className="w-4 h-4 text-blue-400 mr-3 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <div className="border-t border-slate-700/50 pt-6">
                      <div className="text-center mb-4">
                        <div className="text-sm text-gray-400">Duration: {service.duration}</div>
                      </div>
                      
                      <Link 
                        to="/schedule"
                        className="group/btn w-full flex items-center justify-center px-6 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-lg rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105"
                      >
                        BOOK NOW
                        <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Process Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              OUR <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent italic">PROCESS</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Simple, efficient, and professional pressure washing service every time
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Free Estimate', description: 'Schedule your free pressure washing estimate online or by phone' },
              { step: '02', title: 'Assessment', description: 'We evaluate your property and create a cleaning plan' },
              { step: '03', title: 'Cleaning', description: 'Our certified team applies professional pressure washing techniques' },
              { step: '04', title: 'Follow-up', description: 'Quality check to ensure complete satisfaction' }
            ].map((process, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-black text-blue-400">{process.step}</span>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-blue-500/30 to-transparent"></div>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{process.title}</h3>
                <p className="text-gray-300">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-900 via-slate-900 to-blue-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            READY TO <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent italic">GET STARTED?</span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-12">
            Choose your service and schedule your free estimate today
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              to="/schedule"
              className="group px-10 py-5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-xl rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25"
            >
              <span className="flex items-center justify-center">
                Schedule Free Estimate
                <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            
            <Link 
              to="/contact"
              className="px-10 py-5 border-2 border-blue-400 text-blue-400 font-bold text-xl rounded-xl hover:bg-blue-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-105"
            >
              Ask Questions
            </Link>
          </div>
        </div>
      </section>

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
    </div>
  )
}

export default ServicesPage

