import React, { useState, useEffect, useRef } from 'react'
import { Calendar, Clock, User, Phone, MapPin, CheckCircle, ArrowLeft } from 'lucide-react'

const SchedulingCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [selectedService, setSelectedService] = useState('')
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [bookingId, setBookingId] = useState(null)
  const [addressSuggestions, setAddressSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [existingBookings, setExistingBookings] = useState([])
  const [showPhonePopup, setShowPhonePopup] = useState(false)
  const addressInputRef = useRef(null)

  // Service duration mapping based on services page
  const serviceDurations = {
    'House Washing': 3, // 3-4 hours, using 3 as average
    'Driveway Cleaning': 2, // 2-3 hours, using 2 as average
    'Deck/Patio Cleaning': 2, // 2-3 hours, using 2 as average
    'Roof Cleaning': 4 // 4-6 hours, using 4 as average
  }

  // Load existing bookings from localStorage
  useEffect(() => {
    const savedBookings = localStorage.getItem('washninjas_bookings')
    if (savedBookings) {
      setExistingBookings(JSON.parse(savedBookings))
    }
  }, [])

  // Function to check if a time slot conflicts with existing bookings
  const isTimeSlotAvailable = (date, time) => {
    if (!selectedService) return true
    
    const serviceDuration = serviceDurations[selectedService] || 2
    const requestedStartTime = convertTimeToMinutes(time)
    const requestedEndTime = requestedStartTime + (serviceDuration * 60)
    
    const dateString = date.toISOString().split('T')[0]
    
    return !existingBookings.some(booking => {
      if (booking.date !== dateString) return false
      
      const bookingDuration = serviceDurations[booking.service] || 2
      const bookingStartTime = convertTimeToMinutes(booking.time)
      const bookingEndTime = bookingStartTime + (bookingDuration * 60)
      
      // Check for overlap
      return (requestedStartTime < bookingEndTime && requestedEndTime > bookingStartTime)
    })
  }

  // Convert time string to minutes for easier comparison
  const convertTimeToMinutes = (timeString) => {
    const [time, period] = timeString.split(' ')
    const [hours, minutes] = time.split(':').map(Number)
    let totalMinutes = hours * 60 + minutes
    
    if (period === 'PM' && hours !== 12) {
      totalMinutes += 12 * 60
    } else if (period === 'AM' && hours === 12) {
      totalMinutes = minutes
    }
    
    return totalMinutes
  }

  // Mock address suggestions for demonstration
  const mockAddresses = [
    '123 Main Street, Indianapolis, IN 46201',
    '456 Main Street, Indianapolis, IN 46202',
    '789 Main Street, Indianapolis, IN 46203',
    '123 Oak Street, Carmel, IN 46032',
    '456 Oak Street, Fishers, IN 46037',
    '789 Oak Street, Noblesville, IN 46060',
    '123 Pine Avenue, Westfield, IN 46074',
    '456 Pine Avenue, Zionsville, IN 46077'
  ]

  // Address autocomplete functionality
  useEffect(() => {
    if (customerAddress.length > 2) {
      const filtered = mockAddresses.filter(address =>
        address.toLowerCase().includes(customerAddress.toLowerCase())
      ).slice(0, 5)
      setAddressSuggestions(filtered)
      setShowSuggestions(filtered.length > 0)
    } else {
      setShowSuggestions(false)
    }
  }, [customerAddress])

  const handleAddressSelect = (address) => {
    setCustomerAddress(address)
    setShowSuggestions(false)
  }

  const services = [
    'House Washing',
    'Driveway Cleaning', 
    'Deck/Patio Cleaning',
    'Roof Cleaning'
  ]

  const timeSlots = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ]

  const submitBooking = async () => {
    if (!selectedDate || !selectedTime || !selectedService || !customerName || !customerPhone || !customerAddress) {
      alert('Please fill in all required fields')
      return
    }

    setIsSubmitting(true)

    try {
      // Prepare booking data for backend API
      const bookingData = {
        name: customerName,
        phone: customerPhone,
        email: customerPhone + '@washninjas.com', // Generate email from phone if not provided
        service_type: selectedService,
        date: selectedDate.toISOString().split('T')[0],
        time: selectedTime,
        address: customerAddress,
        notes: '',
        property_type: 'Residential',
        property_size: 'Medium',
        urgency_level: 'Not Urgent'
      }

      // Try to send to backend API first
      try {
        const response = await fetch('https://5001-i8a8swg2qnjhch160p8qq-ae0560ac.manusvm.computer/api/bookings/direct', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(bookingData)
        })

        if (response.ok) {
          const result = await response.json()
          console.log('Booking successfully sent to backend:', result)
          setBookingId(result.booking_id || Date.now())
        } else {
          console.warn('Backend API failed, falling back to localStorage')
          throw new Error('Backend API failed')
        }
      } catch (apiError) {
        console.warn('Backend API not available, using localStorage fallback:', apiError)
        
        // Fallback to localStorage if backend is not available
        const localBookingData = {
          id: Date.now(),
          date: selectedDate.toISOString().split('T')[0],
          time: selectedTime,
          service: selectedService,
          duration: serviceDurations[selectedService] || 2,
          customer: {
            name: customerName,
            phone: customerPhone,
            address: customerAddress
          },
          status: 'confirmed',
          price: 350, // Default price
          createdAt: new Date().toISOString()
        }

        // Save to localStorage as fallback
        const existingBookings = JSON.parse(localStorage.getItem('washninjas_bookings') || '[]')
        existingBookings.push(localBookingData)
        localStorage.setItem('washninjas_bookings', JSON.stringify(existingBookings))
        
        // Update state to reflect new booking
        setExistingBookings(existingBookings)
        setBookingId(localBookingData.id)
      }

      setShowConfirmation(true)
      
      // Scroll to confirmation message
      setTimeout(() => {
        const confirmationElement = document.getElementById('confirmation-message')
        if (confirmationElement) {
          confirmationElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }
      }, 100)

    } catch (error) {
      console.error('Error submitting booking:', error)
      alert('There was an error submitting your booking. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day))
    }
    
    return days
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const isDateDisabled = (date) => {
    if (!date) return true
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return date < today
  }

  const isDateSelected = (date) => {
    if (!date || !selectedDate) return false
    return date.toDateString() === selectedDate.toDateString()
  }

  const handleDateSelect = (date) => {
    if (isDateDisabled(date)) return
    setSelectedDate(date)
    setSelectedTime(null)
  }

  const handleTimeSelect = (time) => {
    setSelectedTime(time)
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      newDate.setMonth(prev.getMonth() + direction)
      return newDate
    })
  }

  const days = getDaysInMonth(currentDate)

  if (showConfirmation) {
    return (
      <div className="max-w-4xl mx-auto p-8">
        <div 
          id="confirmation-message"
          data-confirmation-box
          className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl p-8 text-center"
        >
          <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-4">Appointment Request Confirmed!</h2>
          <p className="text-gray-300 mb-6">
            Thank you! We've received your appointment request and will contact you shortly to confirm the details.
          </p>
          {bookingId && (
            <p className="text-cyan-400 font-semibold mb-4">
              Booking Reference: #{bookingId}
            </p>
          )}
          <div className="bg-slate-800/50 rounded-xl p-6 text-left max-w-md mx-auto mb-6">
            <h3 className="text-white font-semibold mb-3">Appointment Details:</h3>
            <div className="space-y-2 text-gray-300">
              <p><strong>Service:</strong> {selectedService}</p>
              <p><strong>Date:</strong> {formatDate(selectedDate)}</p>
              <p><strong>Time:</strong> {selectedTime}</p>
              <p><strong>Customer:</strong> {customerName}</p>
              <p><strong>Phone:</strong> {customerPhone}</p>
              <p><strong>Address:</strong> {customerAddress}</p>
            </div>
          </div>
          <button
            onClick={() => {
              setSelectedDate(null)
              setSelectedTime(null)
              setSelectedService('')
              setCustomerName('')
              setCustomerPhone('')
              setCustomerAddress('')
              setBookingId(null)
              setShowConfirmation(false)
            }}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all duration-200"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Schedule Another Appointment
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Emergency Banner */}
      <div className="absolute top-17 left-0 right-0 backdrop-blur-sm border-b z-30" style={{background: '#ff8000'}}>
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-white font-bold text-sm">24/7 Emergency & Special Requests</span>
            <span className="text-red-200 text-sm">Available anytime</span>
          </div>
          <button
            onClick={() => setShowPhonePopup(true)}
            className="px-4 py-1 text-white font-bold text-sm rounded-lg transition-all duration-300" style={{background: '#cc6600'}}
          >
            Call Now
          </button>
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto p-8 pt-28">
      <div className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden">
        
        {/* Calendar Header */}
        <div className="bg-gradient-to-r from-cyan-600 to-blue-600 p-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigateMonth(-1)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            
            <h2 className="text-2xl font-bold text-white">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            
            <button
              onClick={() => navigateMonth(1)}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white rotate-180" />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="p-6">
          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {dayNames.map(day => (
              <div key={day} className="text-center text-gray-400 font-semibold py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-2 mb-8">
            {days.map((date, index) => (
              <button
                key={index}
                onClick={() => handleDateSelect(date)}
                disabled={isDateDisabled(date)}
                className={`
                  aspect-square p-2 rounded-lg border-2 transition-all duration-200 text-center
                  ${!date ? 'invisible' : ''}
                  ${isDateSelected(date) 
                    ? '!bg-blue-600 !border-blue-500 !text-white scale-105 font-bold shadow-lg' 
                    : isDateDisabled(date) 
                      ? 'bg-gray-700/30 text-gray-500 cursor-not-allowed border-gray-600/30' 
                      : 'bg-white border-gray-300 text-gray-800 hover:border-cyan-400 hover:scale-105'
                  }
                `}
              >
                {date && date.getDate()}
              </button>
            ))}
          </div>

          {/* Time Selection */}
          {selectedDate && (
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-cyan-400" />
                Available Times for {formatDate(selectedDate)}
              </h3>
              
              <div className="grid grid-cols-5 gap-3">
                {timeSlots.map((time) => {
                  const isAvailable = isTimeSlotAvailable(selectedDate, time)
                  return (
                    <button
                      key={time}
                      onClick={() => isAvailable && handleTimeSelect(time)}
                      disabled={!isAvailable}
                      className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                        selectedTime === time
                          ? 'bg-blue-500 text-white shadow-lg'
                          : isAvailable
                          ? 'bg-slate-700/50 text-gray-300 hover:bg-slate-600/50 hover:text-white'
                          : 'bg-red-900/30 text-red-400 cursor-not-allowed opacity-50'
                      }`}
                    >
                      {time}
                      {!isAvailable && (
                        <div className="text-xs mt-1">Booked</div>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Service Details Form */}
          {selectedDate && selectedTime && (
            <div className="bg-slate-800/50 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <User className="w-5 h-5 mr-2 text-cyan-400" />
                Service Details
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Service Type
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="">Select a service</option>
                    {services.map(service => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Phone className="w-4 h-4 inline mr-1" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="(123) 456-7890"
                    className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Service Address
                  </label>
                  <input
                    ref={addressInputRef}
                    type="text"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Start typing your address..."
                    className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-gray-400 focus:border-cyan-400 focus:outline-none"
                  />
                  
                  {/* Address Suggestions Dropdown */}
                  {showSuggestions && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                      {addressSuggestions.map((address, index) => (
                        <button
                          key={index}
                          onClick={() => handleAddressSelect(address)}
                          className="w-full text-left px-4 py-3 hover:bg-gray-100 border-b border-gray-200 last:border-b-0 flex items-center text-gray-800"
                        >
                          <MapPin className="w-4 h-4 mr-3 text-gray-500" />
                          {address}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Appointment Summary */}
              {selectedService && customerName && customerPhone && customerAddress && (
                <div className="mt-8 p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-xl">
                  <h4 className="text-lg font-semibold text-cyan-400 mb-4">Appointment Summary</h4>
                  <div className="grid md:grid-cols-2 gap-4 text-gray-300">
                    <div>
                      <p><strong>Service:</strong> {selectedService}</p>
                      <p><strong>Date:</strong> {formatDate(selectedDate)}</p>
                      <p><strong>Time:</strong> {selectedTime}</p>
                    </div>
                    <div>
                      <p><strong>Customer:</strong> {customerName}</p>
                      <p><strong>Phone:</strong> {customerPhone}</p>
                      <p><strong>Address:</strong> {customerAddress}</p>
                    </div>
                  </div>
                  
                  <button
                    onClick={submitBooking}
                    disabled={isSubmitting}
                    className={`w-full mt-6 px-8 py-4 font-bold text-lg rounded-xl transition-all duration-300 transform ${
                      isSubmitting 
                        ? 'bg-gray-600 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:from-cyan-600 hover:to-blue-600 hover:scale-105'
                    }`}
                  >
                    {isSubmitting ? 'Submitting...' : 'Confirm Appointment Request'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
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
  )
}

export default SchedulingCalendar

