import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, ArrowRight, Droplets } from 'lucide-react'
import { useState } from 'react'

const PricingPage = () => {
  const [showPhonePopup, setShowPhonePopup] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Special Request Banner - Under Header */}
      <div className="absolute top-17 left-0 right-0 border-b backdrop-blur-sm z-30" style={{background: "#ff8000"}}>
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
      
      <div className="flex items-center justify-center pt-32">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-12 border border-slate-700/50">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Droplets className="w-10 h-10 text-blue-400" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
            Custom <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Pricing</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8">
            Every pressure washing project is unique. We provide customized quotes based on your specific needs and property requirements.
          </p>
          
          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-center text-gray-300">
              <Clock className="w-5 h-5 text-blue-400 mr-3" />
              <span>Free estimates and consultations</span>
            </div>
            <div className="flex items-center justify-center text-gray-300">
              <MapPin className="w-5 h-5 text-blue-400 mr-3" />
              <span>Pricing based on surface area and cleaning type</span>
            </div>
            <div className="flex items-center justify-center text-gray-300">
              <Mail className="w-5 h-5 text-blue-400 mr-3" />
              <span>No hidden fees or surprise charges</span>
            </div>
          </div>
          
          <p className="text-gray-400 mb-8">
            Contact us today to schedule your free estimate and receive a personalized quote for your pressure washing needs.
          </p>
          
          <Link 
            to="/contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105"
          >
            Get Your Free Quote
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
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
      </div>
    </div>
  )
}

export default PricingPage

