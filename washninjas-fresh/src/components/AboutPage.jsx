import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Award, Users, Clock, CheckCircle, Star, Droplets } from 'lucide-react'
import { useState } from 'react'

const AboutPage = () => {
  const [showPhonePopup, setShowPhonePopup] = useState(false)
  const stats = [
    { number: '15+', label: 'Years Experience', icon: Award },
    { number: '2500+', label: 'Properties Cleaned', icon: Droplets },
    { number: '100%', label: 'Satisfaction Rate', icon: CheckCircle },
    { number: '24/7', label: 'Emergency Service', icon: Clock }
  ]

  const values = [
    {
      title: 'Quality First',
      description: 'We never compromise on the quality of our pressure washing services. Every property receives our full attention and expertise.',
      icon: Award
    },
    {
      title: 'Reliability',
      description: 'On-time service, consistent results, and dependable communication. You can count on us for all your cleaning needs.',
      icon: Clock
    },
    {
      title: 'Safety',
      description: 'Licensed, insured, and trained professionals using eco-friendly cleaning solutions and safe techniques.',
      icon: Shield
    },
    {
      title: 'Customer Focus',
      description: 'Your satisfaction is our priority. We listen, adapt, and deliver exactly the cleaning results you need.',
      icon: Users
    }
  ]

  const team = [
    {
      name: 'Marcus Johnson',
      role: 'Founder & Lead Technician',
      experience: '15+ years',
      specialties: ['House Washing', 'Commercial Cleaning', 'Team Leadership']
    },
    {
      name: 'Sarah Chen',
      role: 'Operations Manager',
      experience: '8+ years',
      specialties: ['Customer Service', 'Quality Control', 'Scheduling']
    },
    {
      name: 'David Rodriguez',
      role: 'Senior Pressure Washing Technician',
      experience: '12+ years',
      specialties: ['Driveway Cleaning', 'Roof Cleaning', 'Training']
    }
  ]

  const certifications = [
    'Licensed Pressure Washing Contractor',
    'Certified Soft Wash Specialist',
    'Commercial Cleaning Certified',
    'Fully Insured ($2M Liability)',
    'Better Business Bureau A+ Rating',
    'Environmental Safety Certified'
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
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-blue-900/80 to-slate-800/90"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-8">
            <Users className="w-4 h-4 mr-2" />
            About Our Company
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            ABOUT
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent italic">
              WashNinjas
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Professional pressure washing experts dedicated to transforming your property with 
            <span className="text-blue-400 font-semibold"> powerful cleaning and exceptional service.</span>
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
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

      {/* Story Section */}
      <section className="py-24 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                OUR <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent italic">STORY</span>
              </h2>
              
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                <p>
                  Founded in 2009, WashNinjas started as a small family business with a simple mission: 
                  to provide the highest quality pressure washing services in our community.
                </p>
                
                <p>
                  What began with one truck and a passion for excellence has grown into the region's 
                  most trusted pressure washing company. We've cleaned thousands of homes and businesses, 
                  from residential driveways to large commercial facilities.
                </p>
                
                <p>
                  Our success comes from our commitment to quality, reliability, and customer satisfaction. 
                  Every property, no matter the size, receives our full attention and expertise.
                </p>
              </div>

              <div className="mt-8">
                <Link 
                  to="/schedule"
                  className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-lg rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105"
                >
                  Work With Us
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
                <h3 className="text-2xl font-bold text-white mb-6">Why Choose WashNinjas?</h3>
                
                <ul className="space-y-4">
                  {[
                    'Licensed and fully insured professionals',
                    'Eco-friendly, biodegradable cleaning solutions',
                    'State-of-the-art pressure washing equipment',
                    'Satisfaction guarantee on all services',
                    'Competitive pricing with no hidden fees',
                    'Emergency and same-day service available'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center text-gray-300">
                      <CheckCircle className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-b from-slate-900/50 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              OUR <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent italic">VALUES</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="group text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="w-8 h-8 text-blue-400" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-4">{value.title}</h3>
                <p className="text-gray-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              MEET THE <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent italic">TEAM</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experienced professionals dedicated to exceptional results
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                  <p className="text-blue-400 font-semibold mb-1">{member.role}</p>
                  <p className="text-gray-400 text-sm">{member.experience}</p>
                </div>

                <div>
                  <h4 className="text-white font-semibold mb-3">Specialties:</h4>
                  <ul className="space-y-2">
                    {member.specialties.map((specialty, idx) => (
                      <li key={idx} className="flex items-center text-gray-300 text-sm">
                        <CheckCircle className="w-4 h-4 text-blue-400 mr-2 flex-shrink-0" />
                        {specialty}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
              LICENSED & <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent italic">CERTIFIED</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Fully licensed, insured, and certified for your peace of mind
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="flex items-center p-6 bg-gradient-to-br from-slate-800/60 to-slate-900/60 backdrop-blur-sm rounded-xl border border-slate-700/30">
                <Shield className="w-6 h-6 text-blue-400 mr-4 flex-shrink-0" />
                <span className="text-gray-300 font-medium">{cert}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-full text-blue-400 font-semibold">
              <Star className="w-5 h-5 mr-2" />
              $2M Liability Insurance Coverage
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-900 via-slate-900 to-blue-900">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
            READY TO <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent italic">WORK</span>
            <br />WITH US?
          </h2>
          
          <p className="text-xl text-gray-300 mb-12">
            Experience the WashNinjas difference. Get your free estimate today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              to="/schedule"
              className="group px-10 py-5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold text-xl rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25"
            >
              <span className="flex items-center justify-center">
                Get Free Estimate
                <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            
            <Link 
              to="/contact"
              className="px-10 py-5 border-2 border-blue-400 text-blue-400 font-bold text-xl rounded-xl hover:bg-blue-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-105"
            >
              Contact Us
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

export default AboutPage

