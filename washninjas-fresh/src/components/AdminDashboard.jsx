import React, { useState, useEffect } from 'react'
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Area, AreaChart
} from 'recharts'
import { 
  Calendar, Users, DollarSign, CheckCircle, Clock, Phone, MapPin, 
  Edit, Save, X, Plus, Trash2, Download, FileText, TrendingUp,
  Settings, LogOut, Eye, EyeOff, Calculator, User, Building,
  Home, Car, Droplets, Zap, Shield, Star, Award, Target, Check
} from 'lucide-react'

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [showPassword, setShowPassword] = useState(false)
  const [editingMetric, setEditingMetric] = useState(null)
  const [tempValue, setTempValue] = useState('')
  
  // Business metrics state with editing capability
  const [metrics, setMetrics] = useState({
    totalRevenue: 24750,
    totalBookings: 89,
    pendingQuotes: 12,
    completedJobs: 67,
    avgJobValue: 375,
    customerSatisfaction: 4.8,
    repeatCustomers: 34,
    monthlyGrowth: 15.2
  })

  // Bookings state with localStorage integration
  const [bookings, setBookings] = useState([])
  
  // Load bookings from localStorage
  useEffect(() => {
    const savedBookings = localStorage.getItem('washninjas_bookings')
    if (savedBookings) {
      const parsed = JSON.parse(savedBookings)
      setBookings(parsed)
    } else {
      // Default bookings if none exist
      const defaultBookings = [
        {
          id: 1,
          date: '2025-07-18T00:00:00.000Z',
          time: '10:00 AM',
          service: 'House Washing',
          customer: { name: 'John Smith', phone: '(555) 123-4567', address: '123 Oak Street, Springfield, CA 90210' },
          status: 'pending',
          price: 450,
          createdAt: '2025-07-15T10:00:00.000Z'
        },
        {
          id: 2,
          date: '2025-07-17T00:00:00.000Z',
          time: '02:00 PM',
          service: 'Driveway Cleaning',
          customer: { name: 'Mike Davis', phone: '(555) 987-6543', address: '456 Pine Road, Springfield, CA 90210' },
          status: 'completed',
          price: 275,
          createdAt: '2025-07-14T14:00:00.000Z'
        },
        {
          id: 3,
          date: '2025-07-20T00:00:00.000Z',
          time: '09:00 AM',
          service: 'Commercial Cleaning',
          customer: { name: 'Sarah Wilson', phone: '(555) 456-7890', address: '789 Business Blvd, Springfield, CA 90210' },
          status: 'confirmed',
          price: 850,
          createdAt: '2025-07-15T09:00:00.000Z'
        }
      ]
      setBookings(defaultBookings)
      localStorage.setItem('washninjas_bookings', JSON.stringify(defaultBookings))
    }
  }, [])

  // Save bookings to localStorage whenever bookings change
  useEffect(() => {
    localStorage.setItem('washninjas_bookings', JSON.stringify(bookings))
  }, [bookings])

  // Pricing Calculator State
  const [calcInputs, setCalcInputs] = useState({
    serviceType: 'house',
    materialType: '',
    squareFootage: '',
    difficulty: 'medium',
    addOns: []
  })
  const [calcResult, setCalcResult] = useState(null)

  // Material types based on service type
  const getMaterialOptions = (serviceType) => {
    const materialMap = {
      house: [
        { value: 'vinyl', label: 'Vinyl Siding', multiplier: 1.0 },
        { value: 'brick', label: 'Brick', multiplier: 1.2 },
        { value: 'stucco', label: 'Stucco', multiplier: 1.1 },
        { value: 'wood', label: 'Wood Siding', multiplier: 1.3 },
        { value: 'aluminum', label: 'Aluminum Siding', multiplier: 0.9 },
        { value: 'stone', label: 'Stone/Rock', multiplier: 1.4 }
      ],
      driveway: [
        { value: 'concrete', label: 'Concrete', multiplier: 1.0 },
        { value: 'asphalt', label: 'Asphalt', multiplier: 0.8 },
        { value: 'pavers', label: 'Pavers/Bricks', multiplier: 1.3 },
        { value: 'gravel', label: 'Gravel', multiplier: 0.7 },
        { value: 'stamped', label: 'Stamped Concrete', multiplier: 1.2 },
        { value: 'exposed', label: 'Exposed Aggregate', multiplier: 1.1 }
      ],
      commercial: [
        { value: 'concrete', label: 'Concrete', multiplier: 1.0 },
        { value: 'metal', label: 'Metal Siding', multiplier: 0.9 },
        { value: 'glass', label: 'Glass/Windows', multiplier: 1.2 },
        { value: 'brick', label: 'Brick', multiplier: 1.1 },
        { value: 'stucco', label: 'Stucco', multiplier: 1.0 },
        { value: 'composite', label: 'Composite Materials', multiplier: 1.1 }
      ],
      deck: [
        { value: 'pressure_treated', label: 'Pressure Treated Wood', multiplier: 1.0 },
        { value: 'cedar', label: 'Cedar', multiplier: 1.2 },
        { value: 'composite', label: 'Composite Decking', multiplier: 0.8 },
        { value: 'redwood', label: 'Redwood', multiplier: 1.3 },
        { value: 'pine', label: 'Pine', multiplier: 0.9 },
        { value: 'concrete', label: 'Concrete Patio', multiplier: 1.1 }
      ],
      roof: [
        { value: 'asphalt_shingles', label: 'Asphalt Shingles', multiplier: 1.0 },
        { value: 'tile', label: 'Clay/Concrete Tile', multiplier: 1.3 },
        { value: 'metal', label: 'Metal Roofing', multiplier: 0.9 },
        { value: 'slate', label: 'Slate', multiplier: 1.5 },
        { value: 'wood_shingles', label: 'Wood Shingles', multiplier: 1.4 },
        { value: 'rubber', label: 'Rubber/EPDM', multiplier: 1.1 }
      ]
    }
    return materialMap[serviceType] || []
  }

  // Employee Management State
  const [employees, setEmployees] = useState([
    { 
      id: 1, 
      name: 'Mike Johnson', 
      role: 'Senior Technician', 
      phone: '(555) 111-2222', 
      status: 'active', 
      schedule: 'Mon-Fri 8AM-5PM',
      availability: {
        monday: { available: true, startTime: '08:00', endTime: '17:00' },
        tuesday: { available: true, startTime: '08:00', endTime: '17:00' },
        wednesday: { available: true, startTime: '08:00', endTime: '17:00' },
        thursday: { available: true, startTime: '08:00', endTime: '17:00' },
        friday: { available: true, startTime: '08:00', endTime: '17:00' },
        saturday: { available: false, startTime: '09:00', endTime: '15:00' },
        sunday: { available: false, startTime: '09:00', endTime: '15:00' }
      }
    },
    { 
      id: 2, 
      name: 'Sarah Davis', 
      role: 'Technician', 
      phone: '(555) 333-4444', 
      status: 'active', 
      schedule: 'Tue-Sat 9AM-6PM',
      availability: {
        monday: { available: false, startTime: '09:00', endTime: '18:00' },
        tuesday: { available: true, startTime: '09:00', endTime: '18:00' },
        wednesday: { available: true, startTime: '09:00', endTime: '18:00' },
        thursday: { available: true, startTime: '09:00', endTime: '18:00' },
        friday: { available: true, startTime: '09:00', endTime: '18:00' },
        saturday: { available: true, startTime: '09:00', endTime: '18:00' },
        sunday: { available: false, startTime: '09:00', endTime: '15:00' }
      }
    },
    { 
      id: 3, 
      name: 'Tom Wilson', 
      role: 'Equipment Specialist', 
      phone: '(555) 555-6666', 
      status: 'active', 
      schedule: 'Mon-Wed-Fri 7AM-4PM',
      availability: {
        monday: { available: true, startTime: '07:00', endTime: '16:00' },
        tuesday: { available: false, startTime: '07:00', endTime: '16:00' },
        wednesday: { available: true, startTime: '07:00', endTime: '16:00' },
        thursday: { available: false, startTime: '07:00', endTime: '16:00' },
        friday: { available: true, startTime: '07:00', endTime: '16:00' },
        saturday: { available: false, startTime: '09:00', endTime: '15:00' },
        sunday: { available: false, startTime: '09:00', endTime: '15:00' }
      }
    }
  ])
  const [showEmployeeForm, setShowEmployeeForm] = useState(false)
  const [newEmployee, setNewEmployee] = useState({ name: '', role: '', phone: '', schedule: '' })

  // Customer Database State
  const [customers, setCustomers] = useState([])
  
  // Load customers from bookings and add last service date
  useEffect(() => {
    const customerMap = new Map()
    
    bookings.forEach(booking => {
      const customerId = booking.customer.name + booking.customer.phone
      const serviceDate = new Date(booking.date)
      
      if (customerMap.has(customerId)) {
        const existing = customerMap.get(customerId)
        if (serviceDate > existing.lastServiceDate) {
          existing.lastServiceDate = serviceDate
          existing.lastService = booking.service
        }
        existing.totalJobs += 1
        existing.totalSpent += booking.price || 0
      } else {
        customerMap.set(customerId, {
          id: customerId,
          name: booking.customer.name,
          phone: booking.customer.phone,
          address: booking.customer.address,
          lastServiceDate: serviceDate,
          lastService: booking.service,
          totalJobs: 1,
          totalSpent: booking.price || 0,
          status: booking.status
        })
      }
    })
    
    setCustomers(Array.from(customerMap.values()))
  }, [bookings])

  // Chart data
  const revenueData = [
    { month: 'Jan', revenue: 18500, bookings: 62 },
    { month: 'Feb', revenue: 21200, bookings: 71 },
    { month: 'Mar', revenue: 19800, bookings: 68 },
    { month: 'Apr', revenue: 23400, bookings: 78 },
    { month: 'May', revenue: 26100, bookings: 85 },
    { month: 'Jun', revenue: 24750, bookings: 89 },
  ]

  const serviceData = [
    { name: 'House Washing', value: 45, color: '#0ea5e9' },
    { name: 'Driveway Cleaning', value: 25, color: '#10b981' },
    { name: 'Commercial', value: 20, color: '#f59e0b' },
    { name: 'Other', value: 10, color: '#ef4444' }
  ]

  // Metric editing functions
  const startEditing = (metric, currentValue) => {
    setEditingMetric(metric)
    setTempValue(currentValue.toString())
  }

  const saveMetric = () => {
    if (editingMetric && tempValue !== '') {
      setMetrics(prev => ({
        ...prev,
        [editingMetric]: parseFloat(tempValue) || tempValue
      }))
    }
    setEditingMetric(null)
    setTempValue('')
  }

  const cancelEditing = () => {
    setEditingMetric(null)
    setTempValue('')
  }

  // Booking management functions
  const updateBookingStatus = (id, newStatus) => {
    setBookings(prev => prev.map(booking => 
      booking.id === id ? { ...booking, status: newStatus } : booking
    ))
  }

  const deleteBooking = (id) => {
    setBookings(prev => prev.filter(booking => booking.id !== id))
  }

  // Job editing state and functions
  const [editingJob, setEditingJob] = useState(null)
  const [editJobData, setEditJobData] = useState({})

  const startEditingJob = (booking) => {
    setEditingJob(booking.id)
    setEditJobData({
      service: booking.service,
      price: booking.price,
      status: booking.status,
      date: booking.date,
      time: booking.time,
      customer: { ...booking.customer }
    })
  }

  const saveJobEdit = () => {
    setBookings(prev => prev.map(booking => 
      booking.id === editingJob 
        ? { ...booking, ...editJobData }
        : booking
    ))
    setEditingJob(null)
    setEditJobData({})
  }

  const cancelJobEdit = () => {
    setEditingJob(null)
    setEditJobData({})
  }

  const updateJobField = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      setEditJobData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setEditJobData(prev => ({
        ...prev,
        [field]: value
      }))
    }
  }

  // Customer Management Functions
  const deleteCustomer = (customerId) => {
    // Remove all bookings for this customer
    setBookings(prev => prev.filter(booking => 
      (booking.customer.name + booking.customer.phone) !== customerId
    ))
    // Customer will be automatically removed from customers array via useEffect
  }

  // Employee Schedule Management Functions
  const updateEmployeeAvailability = (employeeId, day, field, value) => {
    setEmployees(prev => prev.map(employee => 
      employee.id === employeeId 
        ? {
            ...employee,
            availability: {
              ...employee.availability,
              [day]: {
                ...employee.availability[day],
                [field]: value
              }
            }
          }
        : employee
    ))
  }

  const addEmployee = () => {
    if (newEmployee.name && newEmployee.role) {
      const employee = {
        id: Date.now(),
        ...newEmployee,
        status: 'active',
        availability: {
          monday: { available: true, startTime: '08:00', endTime: '17:00' },
          tuesday: { available: true, startTime: '08:00', endTime: '17:00' },
          wednesday: { available: true, startTime: '08:00', endTime: '17:00' },
          thursday: { available: true, startTime: '08:00', endTime: '17:00' },
          friday: { available: true, startTime: '08:00', endTime: '17:00' },
          saturday: { available: false, startTime: '09:00', endTime: '15:00' },
          sunday: { available: false, startTime: '09:00', endTime: '15:00' }
        }
      }
      setEmployees(prev => [...prev, employee])
      setNewEmployee({ name: '', role: '', phone: '', schedule: '' })
      setShowEmployeeForm(false)
    }
  }

  const deleteEmployee = (employeeId) => {
    setEmployees(prev => prev.filter(employee => employee.id !== employeeId))
  }

  const toggleEmployeeStatus = (employeeId) => {
    setEmployees(prev => prev.map(employee => 
      employee.id === employeeId 
        ? { ...employee, status: employee.status === 'active' ? 'inactive' : 'active' }
        : employee
    ))
  }

  // Employee Edit State and Functions
  const [editingEmployee, setEditingEmployee] = useState(null)
  const [editEmployeeData, setEditEmployeeData] = useState({})

  const startEditEmployee = (employee) => {
    setEditingEmployee(employee.id)
    setEditEmployeeData({
      name: employee.name,
      role: employee.role,
      phone: employee.phone,
      schedule: employee.schedule,
      availability: { ...employee.availability }
    })
  }

  const updateEditEmployeeAvailability = (day, field, value) => {
    setEditEmployeeData(prev => ({
      ...prev,
      availability: {
        ...prev.availability,
        [day]: {
          ...prev.availability[day],
          [field]: value
        }
      }
    }))
  }

  const generateScheduleText = (availability) => {
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    
    const availableDays = days.map((day, index) => ({
      day: dayNames[index],
      available: availability[day].available,
      startTime: availability[day].startTime,
      endTime: availability[day].endTime
    })).filter(d => d.available)
    
    if (availableDays.length === 0) return 'No scheduled hours'
    
    // Group consecutive days
    const groups = []
    let currentGroup = [availableDays[0]]
    
    for (let i = 1; i < availableDays.length; i++) {
      const current = availableDays[i]
      const previous = availableDays[i - 1]
      
      // Check if times match and days are consecutive
      if (current.startTime === previous.startTime && 
          current.endTime === previous.endTime &&
          days.indexOf(current.day.toLowerCase() + 'day') === days.indexOf(previous.day.toLowerCase() + 'day') + 1) {
        currentGroup.push(current)
      } else {
        groups.push(currentGroup)
        currentGroup = [current]
      }
    }
    groups.push(currentGroup)
    
    // Format groups
    return groups.map(group => {
      const startTime = group[0].startTime
      const endTime = group[0].endTime
      const timeStr = `${formatTime(startTime)}-${formatTime(endTime)}`
      
      if (group.length === 1) {
        return `${group[0].day} ${timeStr}`
      } else if (group.length > 2) {
        return `${group[0].day}-${group[group.length - 1].day} ${timeStr}`
      } else {
        return `${group[0].day},${group[1].day} ${timeStr}`
      }
    }).join(', ')
  }
  
  const formatTime = (time24) => {
    const [hours, minutes] = time24.split(':')
    const hour = parseInt(hours)
    const ampm = hour >= 12 ? 'PM' : 'AM'
    const hour12 = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour
    return `${hour12}${minutes === '00' ? '' : ':' + minutes}${ampm}`
  }

  const saveEmployeeEdit = () => {
    // Update schedule text based on availability
    const updatedSchedule = generateScheduleText(editEmployeeData.availability)
    
    setEmployees(prev => prev.map(employee => 
      employee.id === editingEmployee 
        ? { 
            ...employee, 
            ...editEmployeeData,
            schedule: updatedSchedule,
            availability: editEmployeeData.availability || employee.availability
          }
        : employee
    ))
    setEditingEmployee(null)
    setEditEmployeeData({})
  }

  const cancelEmployeeEdit = () => {
    setEditingEmployee(null)
    setEditEmployeeData({})
  }

  // Customer Edit State and Functions
  const [editingCustomer, setEditingCustomer] = useState(null)
  const [editCustomerData, setEditCustomerData] = useState({})

  const startEditCustomer = (customer) => {
    setEditingCustomer(customer.id)
    setEditCustomerData({
      name: customer.name,
      phone: customer.phone,
      address: customer.address
    })
  }

  const saveCustomerEdit = () => {
    // Update all bookings for this customer
    setBookings(prev => prev.map(booking => {
      const customerId = booking.customer.name + booking.customer.phone
      if (customerId === editingCustomer) {
        return {
          ...booking,
          customer: {
            ...booking.customer,
            name: editCustomerData.name,
            phone: editCustomerData.phone,
            address: editCustomerData.address
          }
        }
      }
      return booking
    }))
    setEditingCustomer(null)
    setEditCustomerData({})
  }

  const cancelCustomerEdit = () => {
    setEditingCustomer(null)
    setEditCustomerData({})
  }

  // AI Pricing Calculator Functions
  const calculatePrice = () => {
    const { serviceType, materialType, squareFootage, difficulty, addOns } = calcInputs
    
    if (!squareFootage || squareFootage <= 0) {
      alert('Please enter a valid square footage')
      return
    }

    if (!materialType) {
      alert('Please select a material type')
      return
    }

    let baseRate = 0
    let materialCosts = {}
    let equipmentTime = 0
    let description = ''

    // Get material multiplier
    const materialOptions = getMaterialOptions(serviceType)
    const selectedMaterial = materialOptions.find(m => m.value === materialType)
    const materialMultiplier = selectedMaterial ? selectedMaterial.multiplier : 1.0

    // Service-specific calculations with realistic material costs
    switch (serviceType) {
      case 'house':
        baseRate = difficulty === 'easy' ? 0.15 : difficulty === 'medium' ? 0.20 : 0.25
        materialCosts = {
          'House Wash Detergent': Math.ceil(squareFootage / 1000) * 12.50,
          'Mildew Remover': Math.ceil(squareFootage / 1500) * 18.75,
          'Surface Protectant': Math.ceil(squareFootage / 1200) * 22.00
        }
        equipmentTime = Math.ceil(squareFootage / 500) * 0.5
        description = `Professional house washing for ${selectedMaterial.label} with eco-friendly detergents`
        break
      case 'driveway':
        baseRate = difficulty === 'easy' ? 0.12 : difficulty === 'medium' ? 0.18 : 0.22
        materialCosts = {
          'Concrete Degreaser': Math.ceil(squareFootage / 800) * 15.25,
          'Oil Stain Remover': Math.ceil(squareFootage / 1000) * 24.50,
          'Sealer (optional)': Math.ceil(squareFootage / 600) * 35.00
        }
        equipmentTime = Math.ceil(squareFootage / 400) * 0.75
        description = `Deep cleaning ${selectedMaterial.label} driveway with specialized degreasers`
        break
      case 'commercial':
        baseRate = difficulty === 'easy' ? 0.10 : difficulty === 'medium' ? 0.14 : 0.18
        materialCosts = {
          'Commercial Detergent': Math.ceil(squareFootage / 2000) * 28.00,
          'Disinfectant': Math.ceil(squareFootage / 1500) * 32.50,
          'Anti-Graffiti Treatment': Math.ceil(squareFootage / 3000) * 45.00
        }
        equipmentTime = Math.ceil(squareFootage / 1000) * 0.4
        description = `Commercial-grade cleaning for ${selectedMaterial.label} with industrial equipment`
        break
      case 'deck':
        baseRate = difficulty === 'easy' ? 0.16 : difficulty === 'medium' ? 0.21 : 0.26
        materialCosts = {
          'Wood Cleaner': Math.ceil(squareFootage / 600) * 19.75,
          'Deck Brightener': Math.ceil(squareFootage / 800) * 16.50,
          'Wood Stain/Sealer': Math.ceil(squareFootage / 400) * 42.00
        }
        equipmentTime = Math.ceil(squareFootage / 300) * 0.6
        description = `${selectedMaterial.label} restoration with specialized cleaning solutions`
        break
      case 'roof':
        baseRate = difficulty === 'easy' ? 0.18 : difficulty === 'medium' ? 0.24 : 0.30
        materialCosts = {
          'Roof Cleaner': Math.ceil(squareFootage / 1000) * 26.00,
          'Moss Killer': Math.ceil(squareFootage / 1200) * 21.75,
          'Protective Coating': Math.ceil(squareFootage / 800) * 38.50
        }
        equipmentTime = Math.ceil(squareFootage / 600) * 0.8
        description = `Safe ${selectedMaterial.label} roof cleaning with specialized low-pressure techniques`
        break
    }

    // Calculate base price with material multiplier
    let totalPrice = squareFootage * baseRate * materialMultiplier

    // Add material costs
    const totalMaterialCost = Object.values(materialCosts).reduce((sum, cost) => sum + cost, 0)
    totalPrice += totalMaterialCost

    // Add equipment time cost ($75/hour)
    const equipmentCost = equipmentTime * 75
    totalPrice += equipmentCost

    // Add-ons
    let addOnCosts = {}
    addOns.forEach(addOn => {
      switch (addOn) {
        case 'gutter':
          addOnCosts['Gutter Cleaning'] = 150
          totalPrice += 150
          break
        case 'windows':
          addOnCosts['Window Cleaning'] = Math.ceil(squareFootage / 100) * 8
          totalPrice += addOnCosts['Window Cleaning']
          break
        case 'concrete':
          addOnCosts['Concrete Sealing'] = squareFootage * 0.08
          totalPrice += addOnCosts['Concrete Sealing']
          break
        case 'emergency':
          addOnCosts['Emergency Service Fee'] = 100
          totalPrice += 100
          break
      }
    })

    // Difficulty multiplier for labor
    const difficultyMultiplier = difficulty === 'easy' ? 1.0 : difficulty === 'medium' ? 1.2 : 1.5
    const laborCost = (totalPrice - totalMaterialCost - equipmentCost) * (difficultyMultiplier - 1)
    totalPrice += laborCost

    // Round to nearest $25
    totalPrice = Math.round(totalPrice / 25) * 25

    setCalcResult({
      totalPrice,
      breakdown: {
        baseRate: `$${baseRate}/sq ft`,
        materialType: selectedMaterial.label,
        materialMultiplier: materialMultiplier,
        squareFootage,
        difficulty,
        materialCosts,
        equipmentCost: equipmentCost.toFixed(2),
        laborCost: laborCost.toFixed(2),
        addOnCosts,
        description
      }
    })
  }

  // Separate completed and uncompleted bookings
  const completedBookings = bookings.filter(booking => booking.status === 'completed')
  const uncompletedBookings = bookings.filter(booking => booking.status !== 'completed')

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Editable Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { key: 'totalRevenue', label: 'Total Revenue', value: `$${metrics.totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-400' },
          { key: 'totalBookings', label: 'Total Bookings', value: metrics.totalBookings, icon: Calendar, color: 'text-blue-400' },
          { key: 'pendingQuotes', label: 'Pending Quotes', value: metrics.pendingQuotes, icon: Clock, color: 'text-yellow-400' },
          { key: 'completedJobs', label: 'Completed Jobs', value: metrics.completedJobs, icon: CheckCircle, color: 'text-green-400' }
        ].map(({ key, label, value, icon: Icon, color }) => (
          <div key={key} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <Icon className={`w-8 h-8 ${color}`} />
              <button
                onClick={() => startEditing(key, typeof value === 'string' ? value.replace(/[$,]/g, '') : value)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Edit className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-400">{label}</p>
              {editingMetric === key ? (
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    className="bg-slate-700 text-white px-2 py-1 rounded text-lg font-bold flex-1"
                    autoFocus
                  />
                  <button onClick={saveMetric} className="text-green-400 hover:text-green-300">
                    <Save className="w-4 h-4" />
                  </button>
                  <button onClick={cancelEditing} className="text-red-400 hover:text-red-300">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <p className="text-2xl font-bold text-white">{value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#f3f4f6' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Service Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={serviceData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {serviceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Recent Bookings</h3>
        <div className="space-y-3">
          {bookings.slice(0, 5).map(booking => (
            <div key={booking.id} className="flex items-center justify-between p-3 bg-slate-700/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  booking.status === 'completed' ? 'bg-green-400' :
                  booking.status === 'confirmed' ? 'bg-blue-400' : 'bg-yellow-400'
                }`} />
                <div>
                  <p className="text-white font-medium">{booking.customer.name}</p>
                  <p className="text-gray-400 text-sm">{booking.service}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white">${booking.price}</p>
                <p className="text-gray-400 text-sm">{new Date(booking.date).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderBookings = () => (
    <div className="space-y-6">
      {/* Completed Jobs Section */}
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <div className="flex items-center mb-4">
          <CheckCircle className="w-6 h-6 text-green-400 mr-3" />
          <h3 className="text-lg font-semibold text-white">Completed Jobs ({completedBookings.length})</h3>
        </div>
        <div className="space-y-3">
          {completedBookings.length === 0 ? (
            <p className="text-gray-400 text-center py-4">No completed jobs yet</p>
          ) : (
            completedBookings.map(booking => (
              <div key={booking.id} className="bg-green-500/10 border border-green-500/30 p-4 rounded-lg">
                {editingJob === booking.id ? (
                  // Edit Mode for Completed Jobs
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-white font-medium">Editing Completed Job for {booking.customer.name}</h4>
                      <div className="flex space-x-2">
                        <button
                          onClick={saveJobEdit}
                          className="px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded hover:bg-green-500/30 transition-colors"
                        >
                          <Save className="w-4 h-4" />
                        </button>
                        <button
                          onClick={cancelJobEdit}
                          className="px-3 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded hover:bg-red-500/30 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Service</label>
                        <select
                          value={editJobData.service || ''}
                          onChange={(e) => updateJobField('service', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        >
                          <option value="House Washing">House Washing</option>
                          <option value="Driveway Cleaning">Driveway Cleaning</option>
                          <option value="Deck/Patio Cleaning">Deck/Patio Cleaning</option>
                          <option value="Roof Cleaning">Roof Cleaning</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Price ($)</label>
                        <input
                          type="number"
                          value={editJobData.price || ''}
                          onChange={(e) => updateJobField('price', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Status</label>
                        <select
                          value={editJobData.status || ''}
                          onChange={(e) => updateJobField('status', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Time</label>
                        <input
                          type="text"
                          value={editJobData.time || ''}
                          onChange={(e) => updateJobField('time', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                          placeholder="e.g., 10:00 AM"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Customer Name</label>
                        <input
                          type="text"
                          value={editJobData.customer?.name || ''}
                          onChange={(e) => updateJobField('customer.name', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Phone</label>
                        <input
                          type="text"
                          value={editJobData.customer?.phone || ''}
                          onChange={(e) => updateJobField('customer.phone', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-300 mb-1">Address</label>
                        <input
                          type="text"
                          value={editJobData.customer?.address || ''}
                          onChange={(e) => updateJobField('customer.address', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  // View Mode for Completed Jobs
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <h4 className="text-white font-medium">{booking.customer.name}</h4>
                        <span className="px-2 py-1 bg-green-500/20 text-green-300 text-xs rounded-full">
                          Completed
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-300">
                        <p><strong>Service:</strong> {booking.service}</p>
                        <p><strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}</p>
                        <p><strong>Time:</strong> {booking.time}</p>
                        <p><strong>Phone:</strong> {booking.customer.phone}</p>
                        <p><strong>Address:</strong> 
                          <a 
                            href={`https://www.google.com/maps?q=${encodeURIComponent(booking.customer.address)}&z=23`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 underline ml-1"
                          >
                            {booking.customer.address}
                          </a>
                        </p>
                        <p><strong>Price:</strong> ${booking.price}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => startEditingJob(booking)}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded hover:bg-blue-500/30 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'pending')}
                        className="px-3 py-1 bg-orange-500/20 text-orange-300 border border-orange-500/30 rounded hover:bg-orange-500/30 transition-colors text-sm"
                      >
                        Unmark Complete
                      </button>
                      <button
                        onClick={() => deleteBooking(booking.id)}
                        className="px-3 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded hover:bg-red-500/30 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Uncompleted Jobs Section */}
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <div className="flex items-center mb-4">
          <Clock className="w-6 h-6 text-yellow-400 mr-3" />
          <h3 className="text-lg font-semibold text-white">Uncompleted Jobs ({uncompletedBookings.length})</h3>
        </div>
        <div className="space-y-3">
          {uncompletedBookings.length === 0 ? (
            <p className="text-gray-400 text-center py-4">No pending jobs</p>
          ) : (
            uncompletedBookings.map(booking => (
              <div key={booking.id} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
                {editingJob === booking.id ? (
                  // Edit Mode
                  <div className="space-y-4">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-white font-medium">Editing Job for {booking.customer.name}</h4>
                      <div className="flex space-x-2">
                        <button
                          onClick={saveJobEdit}
                          className="px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded hover:bg-green-500/30 transition-colors"
                        >
                          <Save className="w-4 h-4" />
                        </button>
                        <button
                          onClick={cancelJobEdit}
                          className="px-3 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded hover:bg-red-500/30 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Service</label>
                        <select
                          value={editJobData.service || ''}
                          onChange={(e) => updateJobField('service', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        >
                          <option value="House Washing">House Washing</option>
                          <option value="Driveway Cleaning">Driveway Cleaning</option>
                          <option value="Deck/Patio Cleaning">Deck/Patio Cleaning</option>
                          <option value="Roof Cleaning">Roof Cleaning</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Price ($)</label>
                        <input
                          type="number"
                          value={editJobData.price || ''}
                          onChange={(e) => updateJobField('price', parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Status</label>
                        <select
                          value={editJobData.status || ''}
                          onChange={(e) => updateJobField('status', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Time</label>
                        <input
                          type="text"
                          value={editJobData.time || ''}
                          onChange={(e) => updateJobField('time', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                          placeholder="e.g., 10:00 AM"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Customer Name</label>
                        <input
                          type="text"
                          value={editJobData.customer?.name || ''}
                          onChange={(e) => updateJobField('customer.name', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Phone</label>
                        <input
                          type="text"
                          value={editJobData.customer?.phone || ''}
                          onChange={(e) => updateJobField('customer.phone', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-300 mb-1">Address</label>
                        <input
                          type="text"
                          value={editJobData.customer?.address || ''}
                          onChange={(e) => updateJobField('customer.address', e.target.value)}
                          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <Clock className="w-5 h-5 text-yellow-400" />
                        <h4 className="text-white font-medium">{booking.customer.name}</h4>
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          booking.status === 'confirmed' ? 'bg-blue-500/20 text-blue-300' : 'bg-yellow-500/20 text-yellow-300'
                        }`}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-300">
                        <p><strong>Service:</strong> {booking.service}</p>
                        <p><strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}</p>
                        <p><strong>Time:</strong> {booking.time}</p>
                        <p><strong>Phone:</strong> {booking.customer.phone}</p>
                        <p><strong>Address:</strong> 
                          <a 
                            href={`https://www.google.com/maps?q=${encodeURIComponent(booking.customer.address)}&z=23`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 underline ml-1"
                          >
                            {booking.customer.address}
                          </a>
                        </p>
                        <p><strong>Price:</strong> ${booking.price}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => startEditingJob(booking)}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded hover:bg-blue-500/30 transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      {booking.status === 'pending' && (
                        <button
                          onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                          className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded hover:bg-blue-500/30 transition-colors text-sm"
                        >
                          Confirm
                        </button>
                      )}
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'completed')}
                        className="px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded hover:bg-green-500/30 transition-colors text-sm"
                      >
                        Mark Complete
                      </button>
                      <button
                        onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                        className="px-3 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded hover:bg-red-500/30 transition-colors text-sm"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => deleteBooking(booking.id)}
                        className="px-3 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded hover:bg-red-500/30 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )

  const renderCustomers = () => (
    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Customer Database ({customers.length})</h3>
        <div className="text-sm text-gray-400">
          Total Revenue: ${customers.reduce((sum, customer) => sum + customer.totalSpent, 0).toLocaleString()}
        </div>
      </div>
      <div className="space-y-4">
        {customers.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No customers found</p>
        ) : (
          customers.map(customer => (
            <div key={customer.id} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
              {editingCustomer === customer.id ? (
                // Edit Mode
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-white font-medium">Editing Customer Information</h4>
                    <div className="flex space-x-2">
                      <button
                        onClick={saveCustomerEdit}
                        className="px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded hover:bg-green-500/30 transition-colors"
                      >
                        <Save className="w-4 h-4" />
                      </button>
                      <button
                        onClick={cancelCustomerEdit}
                        className="px-3 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded hover:bg-red-500/30 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Customer Name</label>
                      <input
                        type="text"
                        value={editCustomerData.name || ''}
                        onChange={(e) => setEditCustomerData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={editCustomerData.phone || ''}
                        onChange={(e) => setEditCustomerData(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-300 mb-1">Address</label>
                      <input
                        type="text"
                        value={editCustomerData.address || ''}
                        onChange={(e) => setEditCustomerData(prev => ({ ...prev, address: e.target.value }))}
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                // View Mode
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium">{customer.name}</h4>
                      <p className="text-sm text-cyan-400 mb-1">
                        Last Service: {customer.lastServiceDate.toLocaleDateString()} - {customer.lastService}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span className="flex items-center">
                          <Phone className="w-4 h-4 mr-1" />
                          {customer.phone}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {customer.address}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-white font-medium">${customer.totalSpent.toLocaleString()}</p>
                      <p className="text-gray-400 text-sm">{customer.totalJobs} job{customer.totalJobs !== 1 ? 's' : ''}</p>
                    </div>
                    <button
                      onClick={() => startEditCustomer(customer)}
                      className="px-3 py-2 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded hover:bg-blue-500/30 transition-colors"
                      title="Edit Customer"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteCustomer(customer.id)}
                      className="px-3 py-2 bg-red-500/20 text-red-300 border border-red-500/30 rounded hover:bg-red-500/30 transition-colors"
                      title="Delete Customer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )

  const renderAnalytics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Monthly Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#f3f4f6' }}
              />
              <Line type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold text-white mb-4">Booking Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#f3f4f6' }}
              />
              <Bar dataKey="bookings" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Avg Job Value', value: `$${metrics.avgJobValue}`, icon: DollarSign, color: 'text-green-400' },
          { label: 'Customer Satisfaction', value: `${metrics.customerSatisfaction}/5.0`, icon: Star, color: 'text-yellow-400' },
          { label: 'Repeat Customers', value: `${metrics.repeatCustomers}%`, icon: Users, color: 'text-blue-400' },
          { label: 'Monthly Growth', value: `+${metrics.monthlyGrowth}%`, icon: TrendingUp, color: 'text-green-400' }
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <Icon className={`w-8 h-8 ${color}`} />
            </div>
            <div className="space-y-2">
              <p className="text-sm text-gray-400">{label}</p>
              <p className="text-2xl font-bold text-white">{value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderPricingCalculator = () => (
    <div className="space-y-6">
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <div className="flex items-center mb-6">
          <Calculator className="w-6 h-6 text-cyan-400 mr-3" />
          <h3 className="text-lg font-semibold text-white">AI-Powered Pricing Calculator</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Form */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Service Type</label>
              <select
                value={calcInputs.serviceType}
                onChange={(e) => setCalcInputs(prev => ({ ...prev, serviceType: e.target.value, materialType: '' }))}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500"
              >
                <option value="house">House Washing</option>
                <option value="driveway">Driveway Cleaning</option>
                <option value="commercial">Commercial Cleaning</option>
                <option value="deck">Deck/Patio Cleaning</option>
                <option value="roof">Roof Cleaning</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Material Type</label>
              <select
                value={calcInputs.materialType}
                onChange={(e) => setCalcInputs(prev => ({ ...prev, materialType: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500"
                disabled={!calcInputs.serviceType}
              >
                <option value="">Select material type...</option>
                {getMaterialOptions(calcInputs.serviceType).map(material => (
                  <option key={material.value} value={material.value}>
                    {material.label} {material.multiplier !== 1.0 && `(${material.multiplier}x)`}
                  </option>
                ))}
              </select>
              {calcInputs.serviceType && (
                <p className="text-xs text-gray-400 mt-1">
                  Material affects pricing based on cleaning difficulty and specialized requirements
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Square Footage</label>
              <input
                type="number"
                value={calcInputs.squareFootage}
                onChange={(e) => setCalcInputs(prev => ({ ...prev, squareFootage: e.target.value }))}
                placeholder="Enter square footage"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Difficulty Level</label>
              <select
                value={calcInputs.difficulty}
                onChange={(e) => setCalcInputs(prev => ({ ...prev, difficulty: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:ring-2 focus:ring-cyan-500"
              >
                <option value="easy">Easy (Standard cleaning)</option>
                <option value="medium">Medium (Moderate buildup)</option>
                <option value="hard">Hard (Heavy buildup/stains)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Add-ons</label>
              <div className="space-y-2">
                {[
                  { id: 'gutter', label: 'Gutter Cleaning (+$150)' },
                  { id: 'windows', label: 'Window Cleaning (+$8/sq ft)' },
                  { id: 'concrete', label: 'Concrete Sealing (+$0.08/sq ft)' },
                  { id: 'emergency', label: 'Emergency Service (+$100)' }
                ].map(addon => (
                  <label key={addon.id} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={calcInputs.addOns.includes(addon.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setCalcInputs(prev => ({ ...prev, addOns: [...prev.addOns, addon.id] }))
                        } else {
                          setCalcInputs(prev => ({ ...prev, addOns: prev.addOns.filter(id => id !== addon.id) }))
                        }
                      }}
                      className="mr-2 rounded"
                    />
                    <span className="text-gray-300">{addon.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={calculatePrice}
              className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200"
            >
              Calculate Price
            </button>
          </div>

          {/* Results */}
          {calcResult && (
            <div className="bg-slate-700/50 p-6 rounded-lg border border-slate-600">
              <h4 className="text-lg font-semibold text-white mb-4">Price Breakdown</h4>
              
              <div className="space-y-4">
                <div className="text-center p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                  <p className="text-sm text-gray-400">Total Price</p>
                  <p className="text-3xl font-bold text-cyan-400">${calcResult.totalPrice}</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Base Rate:</span>
                    <span className="text-white">{calcResult.breakdown.baseRate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Material Type:</span>
                    <span className="text-white">{calcResult.breakdown.materialType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Material Multiplier:</span>
                    <span className="text-white">{calcResult.breakdown.materialMultiplier}x</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Square Footage:</span>
                    <span className="text-white">{calcResult.breakdown.squareFootage} sq ft</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Difficulty:</span>
                    <span className="text-white capitalize">{calcResult.breakdown.difficulty}</span>
                  </div>
                  
                  <div className="border-t border-slate-600 pt-3">
                    <p className="text-sm font-medium text-gray-300 mb-2">Material Costs:</p>
                    {Object.entries(calcResult.breakdown.materialCosts).map(([material, cost]) => (
                      <div key={material} className="flex justify-between text-sm">
                        <span className="text-gray-400">{material}:</span>
                        <span className="text-white">${cost.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">Equipment Time:</span>
                    <span className="text-white">${calcResult.breakdown.equipmentCost}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-400">Labor Cost:</span>
                    <span className="text-white">${calcResult.breakdown.laborCost}</span>
                  </div>

                  {Object.keys(calcResult.breakdown.addOnCosts).length > 0 && (
                    <div className="border-t border-slate-600 pt-3">
                      <p className="text-sm font-medium text-gray-300 mb-2">Add-ons:</p>
                      {Object.entries(calcResult.breakdown.addOnCosts).map(([addon, cost]) => (
                        <div key={addon} className="flex justify-between text-sm">
                          <span className="text-gray-400">{addon}:</span>
                          <span className="text-white">${typeof cost === 'number' ? cost.toFixed(2) : cost}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 p-3 bg-slate-600/50 rounded">
                  <p className="text-sm text-gray-300">{calcResult.breakdown.description}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Pricing Guidelines */}
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <h4 className="text-lg font-semibold text-white mb-4">Pricing Guidelines</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { service: 'House Washing', rate: '$0.15-0.25/sq ft', icon: Home },
            { service: 'Driveway Cleaning', rate: '$0.12-0.22/sq ft', icon: Car },
            { service: 'Commercial', rate: '$0.10-0.18/sq ft', icon: Building },
            { service: 'Deck/Patio', rate: '$0.16-0.26/sq ft', icon: Home },
            { service: 'Roof Cleaning', rate: '$0.18-0.30/sq ft', icon: Shield },
            { service: 'Emergency Service', rate: '+$100 fee', icon: Zap }
          ].map(({ service, rate, icon: Icon }) => (
            <div key={service} className="bg-slate-700/50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <Icon className="w-5 h-5 text-cyan-400 mr-2" />
                <h5 className="font-medium text-white">{service}</h5>
              </div>
              <p className="text-gray-400 text-sm">{rate}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderScheduleManager = () => (
    <div className="space-y-6">
      {/* Today's Schedule */}
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-4">Today's Schedule</h3>
        <div className="space-y-3">
          {bookings
            .filter(booking => {
              const bookingDate = new Date(booking.date)
              const today = new Date()
              return bookingDate.toDateString() === today.toDateString()
            })
            .map(booking => (
              <div key={booking.id} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-medium">{booking.time} - {booking.customer.name}</h4>
                    <p className="text-gray-400">{booking.service} at {booking.customer.address}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    booking.status === 'completed' ? 'bg-green-500/20 text-green-300' :
                    booking.status === 'confirmed' ? 'bg-blue-500/20 text-blue-300' : 'bg-yellow-500/20 text-yellow-300'
                  }`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Employee Schedule Calendar */}
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-6">Employee Schedule Calendar</h3>
        <div className="space-y-6">
          {employees.map(employee => (
            <div key={employee.id} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium">{employee.name}</h4>
                    <p className="text-gray-400 text-sm">{employee.role}</p>
                  </div>
                </div>
                <button
                  onClick={() => deleteEmployee(employee.id)}
                  className="px-3 py-2 bg-red-500/20 text-red-300 border border-red-500/30 rounded hover:bg-red-500/30 transition-colors"
                  title="Delete Employee"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              
              {/* Weekly Schedule Grid */}
              <div className="grid grid-cols-7 gap-2">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => {
                  const dayKey = day.toLowerCase()
                  const availability = employee.availability[dayKey]
                  
                  return (
                    <div key={day} className="bg-slate-600/50 p-3 rounded border border-slate-500">
                      <h5 className="text-white text-sm font-medium mb-2">{day.slice(0, 3)}</h5>
                      
                      {/* Available Toggle */}
                      <div className="mb-2">
                        <label className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={availability.available}
                            onChange={(e) => updateEmployeeAvailability(employee.id, dayKey, 'available', e.target.checked)}
                            className="rounded bg-slate-700 border-slate-500 text-cyan-500 focus:ring-cyan-500"
                          />
                          <span className="text-xs text-gray-300">Available</span>
                        </label>
                      </div>
                      
                      {/* Time Inputs */}
                      {availability.available && (
                        <div className="space-y-2">
                          <div>
                            <label className="block text-xs text-gray-400 mb-1">Start</label>
                            <input
                              type="time"
                              value={availability.startTime}
                              onChange={(e) => updateEmployeeAvailability(employee.id, dayKey, 'startTime', e.target.value)}
                              className="w-full px-2 py-1 text-xs bg-slate-700 border border-slate-500 rounded text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-xs text-gray-400 mb-1">End</label>
                            <input
                              type="time"
                              value={availability.endTime}
                              onChange={(e) => updateEmployeeAvailability(employee.id, dayKey, 'endTime', e.target.value)}
                              className="w-full px-2 py-1 text-xs bg-slate-700 border border-slate-500 rounded text-white"
                            />
                          </div>
                        </div>
                      )}
                      
                      {!availability.available && (
                        <div className="text-center py-2">
                          <span className="text-xs text-red-400">Off</span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Employee Management */}
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-white">Team Management</h3>
          <button
            onClick={() => setShowEmployeeForm(true)}
            className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Employee
          </button>
        </div>

        {showEmployeeForm && (
          <div className="mb-6 p-4 bg-slate-700/50 rounded-lg border border-slate-600">
            <h4 className="text-white font-medium mb-4">Add New Employee</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                value={newEmployee.name}
                onChange={(e) => setNewEmployee(prev => ({ ...prev, name: e.target.value }))}
                className="px-3 py-2 bg-slate-600 border border-slate-500 rounded text-white"
              />
              <input
                type="text"
                placeholder="Role"
                value={newEmployee.role}
                onChange={(e) => setNewEmployee(prev => ({ ...prev, role: e.target.value }))}
                className="px-3 py-2 bg-slate-600 border border-slate-500 rounded text-white"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={newEmployee.phone}
                onChange={(e) => setNewEmployee(prev => ({ ...prev, phone: e.target.value }))}
                className="px-3 py-2 bg-slate-600 border border-slate-500 rounded text-white"
              />
              <input
                type="text"
                placeholder="Schedule (e.g., Mon-Fri 8AM-5PM)"
                value={newEmployee.schedule}
                onChange={(e) => setNewEmployee(prev => ({ ...prev, schedule: e.target.value }))}
                className="px-3 py-2 bg-slate-600 border border-slate-500 rounded text-white"
              />
            </div>
            <div className="flex space-x-3 mt-4">
              <button
                onClick={addEmployee}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
              >
                Add Employee
              </button>
              <button
                onClick={() => setShowEmployeeForm(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          {employees.map(employee => (
            <div key={employee.id} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-cyan-500/20 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    {editingEmployee === employee.id ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={editEmployeeData.name}
                            onChange={(e) => setEditEmployeeData(prev => ({ ...prev, name: e.target.value }))}
                            className="px-2 py-1 bg-slate-600 border border-slate-500 rounded text-white text-sm"
                            placeholder="Name"
                          />
                          <input
                            type="text"
                            value={editEmployeeData.role}
                            onChange={(e) => setEditEmployeeData(prev => ({ ...prev, role: e.target.value }))}
                            className="px-2 py-1 bg-slate-600 border border-slate-500 rounded text-white text-sm"
                            placeholder="Role"
                          />
                          <input
                            type="tel"
                            value={editEmployeeData.phone}
                            onChange={(e) => setEditEmployeeData(prev => ({ ...prev, phone: e.target.value }))}
                            className="px-2 py-1 bg-slate-600 border border-slate-500 rounded text-white text-sm"
                            placeholder="Phone"
                          />
                          <div className="px-2 py-1 bg-slate-600 border border-slate-500 rounded text-white text-sm">
                            {generateScheduleText(editEmployeeData.availability)}
                          </div>
                        </div>
                        
                        {/* Weekly Schedule Editor */}
                        <div className="bg-slate-600/30 p-3 rounded border border-slate-500">
                          <h5 className="text-white text-sm font-medium mb-3">Edit Schedule</h5>
                          <div className="grid grid-cols-7 gap-1">
                            {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => {
                              const dayKey = day.toLowerCase()
                              const availability = editEmployeeData.availability[dayKey]
                              
                              return (
                                <div key={day} className="bg-slate-700/50 p-2 rounded border border-slate-600">
                                  <h6 className="text-white text-xs font-medium mb-1">{day.slice(0, 3)}</h6>
                                  
                                  {/* Available Toggle */}
                                  <div className="mb-1">
                                    <label className="flex items-center space-x-1">
                                      <input
                                        type="checkbox"
                                        checked={availability.available}
                                        onChange={(e) => updateEditEmployeeAvailability(dayKey, 'available', e.target.checked)}
                                        className="rounded bg-slate-700 border-slate-500 text-cyan-500 focus:ring-cyan-500"
                                      />
                                      <span className="text-xs text-gray-300">On</span>
                                    </label>
                                  </div>
                                  
                                  {/* Time Inputs */}
                                  {availability.available && (
                                    <div className="space-y-1">
                                      <input
                                        type="time"
                                        value={availability.startTime}
                                        onChange={(e) => updateEditEmployeeAvailability(dayKey, 'startTime', e.target.value)}
                                        className="w-full px-1 py-0.5 text-xs bg-slate-800 border border-slate-600 rounded text-white"
                                      />
                                      <input
                                        type="time"
                                        value={availability.endTime}
                                        onChange={(e) => updateEditEmployeeAvailability(dayKey, 'endTime', e.target.value)}
                                        className="w-full px-1 py-0.5 text-xs bg-slate-800 border border-slate-600 rounded text-white"
                                      />
                                    </div>
                                  )}
                                  
                                  {!availability.available && (
                                    <div className="text-center py-1">
                                      <span className="text-xs text-red-400">Off</span>
                                    </div>
                                  )}
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <h4 className="text-white font-medium">{employee.name}</h4>
                        <p className="text-gray-400 text-sm">{employee.role}</p>
                        <p className="text-gray-400 text-sm">{employee.phone}</p>
                        <p className="text-gray-400 text-sm">{employee.schedule}</p>
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    employee.status === 'active' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
                  }`}>
                    {employee.status}
                  </span>
                  
                  {editingEmployee === employee.id ? (
                    <>
                      <button
                        onClick={saveEmployeeEdit}
                        className="px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded hover:bg-green-500/30 transition-colors"
                        title="Save Changes"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={cancelEmployeeEdit}
                        className="px-3 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded hover:bg-red-500/30 transition-colors"
                        title="Cancel Edit"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEditEmployee(employee)}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded hover:bg-blue-500/30 transition-colors"
                        title="Edit Employee"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleEmployeeStatus(employee.id)}
                        className="px-3 py-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded hover:bg-blue-500/30 transition-colors text-sm"
                      >
                        Toggle Status
                      </button>
                      <button
                        onClick={() => deleteEmployee(employee.id)}
                        className="px-3 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded hover:bg-red-500/30 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderReports = () => (
    <div className="space-y-6">
      <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-semibold text-white mb-6">Business Reports</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'Revenue Report', description: 'Monthly revenue breakdown and trends', icon: DollarSign, action: 'Download PDF' },
            { title: 'Customer Database', description: 'Complete customer information export', icon: Users, action: 'Export Excel' },
            { title: 'Service Analytics', description: 'Service performance and popularity', icon: BarChart, action: 'View Report' },
            { title: 'Employee Performance', description: 'Team productivity and schedules', icon: Award, action: 'Generate Report' },
            { title: 'Booking Trends', description: 'Booking patterns and forecasting', icon: TrendingUp, action: 'Download CSV' },
            { title: 'Financial Summary', description: 'Comprehensive financial overview', icon: FileText, action: 'Export PDF' }
          ].map(({ title, description, icon: Icon, action }) => (
            <div key={title} className="bg-slate-700/50 p-6 rounded-lg border border-slate-600">
              <div className="flex items-center mb-4">
                <Icon className="w-8 h-8 text-cyan-400 mr-3" />
                <div>
                  <h4 className="text-white font-medium">{title}</h4>
                  <p className="text-gray-400 text-sm">{description}</p>
                </div>
              </div>
              <button className="w-full px-4 py-2 bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded hover:bg-cyan-500/30 transition-colors flex items-center justify-center">
                <Download className="w-4 h-4 mr-2" />
                {action}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'This Month Revenue', value: `$${metrics.totalRevenue.toLocaleString()}`, change: '+12.5%', positive: true },
          { label: 'Active Customers', value: bookings.length, change: '+8.2%', positive: true },
          { label: 'Completion Rate', value: '94.2%', change: '+2.1%', positive: true },
          { label: 'Avg Response Time', value: '2.3 hrs', change: '-15.4%', positive: true }
        ].map(({ label, value, change, positive }) => (
          <div key={label} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <div className="space-y-2">
              <p className="text-sm text-gray-400">{label}</p>
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className={`text-sm ${positive ? 'text-green-400' : 'text-red-400'}`}>
                {change} from last month
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <div className="bg-slate-800/50 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Droplets className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">WashNinjas Admin</h1>
              <p className="text-gray-400 text-sm">Business Management Dashboard</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
              {showPassword ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
              Change Password
            </button>
            <button
              onClick={() => window.location.hash = '/'}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-slate-800/30 border-b border-slate-700 px-6">
        <div className="flex space-x-1">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart },
            { id: 'bookings', label: 'Bookings', icon: Calendar },
            { id: 'customers', label: 'Customers', icon: Users },
            { id: 'analytics', label: 'Analytics', icon: TrendingUp },
            { id: 'pricing', label: 'Pricing Calculator', icon: Calculator },
            { id: 'schedule', label: 'Schedule Manager', icon: Clock },
            { id: 'reports', label: 'Reports', icon: FileText }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                activeTab === id
                  ? 'text-cyan-400 border-cyan-400'
                  : 'text-white border-transparent hover:text-cyan-300 hover:border-gray-600'
              }`}
            >
              <Icon className="w-4 h-4 mr-2" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'bookings' && renderBookings()}
        {activeTab === 'customers' && renderCustomers()}
        {activeTab === 'analytics' && renderAnalytics()}
        {activeTab === 'pricing' && renderPricingCalculator()}
        {activeTab === 'schedule' && renderScheduleManager()}
        {activeTab === 'reports' && renderReports()}
      </div>
    </div>
  )
}

export default AdminDashboard

