import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageSquare, Calendar } from 'lucide-react'

const ContactPage = () => {
  const [showPhonePopup, setShowPhonePopup] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    urgency: '',
    message: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const services = [
    'House Washing',
    'Driveway Cleaning',
    'Commercial Cleaning',
    'Deck Cleaning',
    'Roof Cleaning',
    'Other / Not Sure'
  ]

  const urgencyLevels = [
    'Not Urgent - Within 2 weeks',
    'Moderate - Within 1 week',
    'Urgent - Within 3 days',
    'Emergency - Same day'
  ]

  const contactInfo = [
    {
      icon: Phone,
      title: 'Call Us',
      primary: '(123) 456-7890',
      secondary: '24/7 Emergency Service',
      action: 'tel:+11234567890'
    },
    {
      icon: Mail,
      title: 'Email Us',
      primary: 'info@washninjas.com',
      secondary: 'Get a quote via email',
      action: 'mailto:info@washninjas.com'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      primary: '123 Main Street',
      secondary: 'Your City, ST 12345',
      action: 'https://maps.google.com'
    }
  ]

  const businessHours = [
    { day: 'Monday - Friday', hours: '7:00 AM - 7:00 PM' },
    { day: 'Saturday', hours: '8:00 AM - 5:00 PM' },
    { day: 'Sunday', hours: 'Emergency Only' }
  ]

  const faqs = [
    {
      question: 'How quickly can you schedule a pressure washing service?',
      answer: 'We offer same-day service and can typically schedule your pressure washing within 24-48 hours for most requests.'
    },
    {
      question: 'Do you offer free estimates?',
      answer: 'Yes! We provide free, detailed estimates for all pressure washing services. No obligation required.'
    },
    {
      question: 'Are your cleaning solutions safe for plants and landscaping?',
      answer: 'Absolutely. We use eco-friendly, biodegradable cleaning solutions that are safe for your plants, pets, and family.'
    },
    {
      question: 'Do you guarantee your pressure washing work?',
      answer: 'Yes, we offer a 100% satisfaction guarantee. If you\'re not completely satisfied with our work, we\'ll make it right.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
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
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/80 to-slate-800/90"></div>        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-8">
            <MessageSquare className="w-4 h-4 mr-2" />
            Get In Touch
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            CONTACT
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent italic">
              WashNinjas
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Ready to transform your property with professional pressure washing? Get your 
            <span className="text-blue-400 font-semibold"> free estimate today</span> and experience the WashNinjas difference.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-blue-400" />
              <span className="text-sm font-medium">Free Estimates</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-blue-400" />
              <span className="text-sm font-medium">Same Day Service</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-blue-400" />
              <span className="text-sm font-medium">100% Guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="relative">
              <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
                <div className="flex items-center mb-8">
                  <Send className="w-6 h-6 text-blue-400 mr-3" />
                  <h2 className="text-2xl font-bold text-white">Request Your Free Quote</h2>
                </div>
                
                <p className="text-gray-300 mb-8">
                  Fill out the form below and we'll get back to you within 24 hours with a customized quote.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(123) 456-7890"
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-semibold text-white mb-2">
                        Service Needed
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                      >
                        <option value="">Select a service</option>
                        {services.map((service, index) => (
                          <option key={index} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      How urgent is this?
                    </label>
                    <select
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
                    >
                      <option value="">Select urgency level</option>
                      {urgencyLevels.map((level, index) => (
                        <option key={index} value={level}>{level}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Describe Your Project
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your pressure washing needs..."
                      className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold text-lg rounded-lg hover:from-pink-600 hover:to-rose-600 transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    disabled={isSubmitted}
                  >
                    {isSubmitted ? (
                      <span className="flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Message Sent!
                      </span>
                    ) : (
                      <span className="flex items-center justify-center">
                        Send My Request
                        <Send className="ml-2 h-5 w-5" />
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Methods */}
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.action}
                    className="group block p-6 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-xl border border-slate-700/30 hover:border-blue-500/30 transition-all duration-300"
                  >
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                        <info.icon className="w-6 h-6 text-blue-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1">{info.title}</h3>
                        <p className="text-blue-400 font-semibold">{info.primary}</p>
                        <p className="text-gray-400 text-sm">{info.secondary}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              {/* Business Hours */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-xl p-6 border border-slate-700/30">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-blue-400 mr-3" />
                  <h3 className="text-lg font-bold text-white">Business Hours</h3>
                </div>
                
                <div className="space-y-3">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-gray-300 font-medium">{schedule.day}</span>
                      <span className="text-blue-400 font-semibold">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-slate-700/50">
                  <p className="text-green-400 text-sm font-medium">
                    Emergency service available 24/7
                  </p>
                </div>
              </div>

              {/* Quick Action */}
              <div className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-xl p-6 border border-slate-700/30">
                <h3 className="text-lg font-bold text-white mb-4">Prefer to Schedule Online?</h3>
                <p className="text-gray-300 mb-4">
                  Use our online scheduling system to book your appointment instantly.
                </p>
                <Link 
                  to="/schedule"
                  className="group inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-300"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Schedule Online
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              FREQUENTLY <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent italic">ASKED</span>
              <br />QUESTIONS
            </h2>
            <p className="text-xl text-gray-300">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-xl p-6 border border-slate-700/30">
                <h3 className="text-lg font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-24 bg-gradient-to-r from-red-900/50 via-slate-900 to-red-900/50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            NEED <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent italic">EMERGENCY</span>
            <br />SERVICE?
          </h2>
          
          <p className="text-xl text-gray-300 mb-12">
            Don't wait! Call us now for same-day emergency pressure washing service.
          </p>
          
          <a 
            href="tel:+11234567890"
            className="group inline-flex items-center px-10 py-5 text-white font-bold text-xl rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/25" style={{background: "#cc6600"}}
          >
            <Phone className="w-6 h-6 mr-3" />
            Call (123) 456-7890 Now
          </a>
          
          <p className="text-gray-400 mt-4">
            Available 24/7 for emergency pressure washing situations
          </p>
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

export default ContactPage

