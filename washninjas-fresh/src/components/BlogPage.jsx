import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, User, Eye, Tag, ArrowRight, Clock, Heart, MessageCircle } from 'lucide-react';

const BlogPage = () => {
  const [showPhonePopup, setShowPhonePopup] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const blogPosts = [
    {
      id: 1,
      title: "Why Your House Deserves More Than a Garden Hose",
      excerpt: "After fifteen years in the pressure washing business, I've seen homeowners try everything from scrub brushes to garden hoses. Here's why your house is practically begging for professional treatment.",
      category: "Residential",
      author: "Mike Thompson",
      date: "2025-01-15",
      readTime: "8 min read",
      views: 2847,
      likes: 156,
      comments: 23,
      featured: true,
      image: "/blog-images/residential-house-washing.jpg",
      tags: ["house washing", "residential", "home maintenance", "curb appeal"]
    },
    {
      id: 2,
      title: "The Business Case for Clean: How Pressure Washing Pays for Itself",
      excerpt: "Last month, a restaurant owner called us in a panic. Health inspectors were coming, and their outdoor seating area looked like a science experiment. What happened next surprised even us.",
      category: "Commercial",
      author: "Sarah Martinez",
      date: "2025-01-12",
      readTime: "6 min read",
      views: 1923,
      likes: 89,
      comments: 15,
      featured: true,
      image: "/blog-images/commercial-pressure-washing.jpg",
      tags: ["commercial", "business", "ROI", "health codes"]
    },
    {
      id: 3,
      title: "Winter Washing: When Mother Nature Fights Back",
      excerpt: "You'd think pressure washing in winter is impossible, right? Wrong. But there are definitely some tricks we've learned the hard way – including why my equipment froze solid that one December morning.",
      category: "Seasonal",
      author: "Jake Wilson",
      date: "2025-01-10",
      readTime: "5 min read",
      views: 1456,
      likes: 67,
      comments: 8,
      featured: false,
      image: "/blog-images/winter-pressure-washing.jpg",
      tags: ["winter", "seasonal", "equipment care", "weather challenges"]
    },
    {
      id: 4,
      title: "DIY Disaster Stories (And When to Call the Pros)",
      excerpt: "We've all been there – standing in Home Depot, convinced we can tackle that grimy driveway ourselves. Sometimes it works out. Sometimes... well, let me tell you about the time someone tried to pressure wash their cat.",
      category: "Tips",
      author: "Lisa Chen",
      date: "2025-01-08",
      readTime: "7 min read",
      views: 3241,
      likes: 234,
      comments: 45,
      featured: false,
      image: "/blog-images/diy-pressure-washing-mistakes.jpg",
      tags: ["DIY", "professional", "mistakes", "safety"]
    },
    {
      id: 5,
      title: "Pressure Washer Shopping: A Recovering Equipment Addict's Guide",
      excerpt: "I'll admit it – I have a problem. My garage looks like a pressure washer showroom. But after testing dozens of machines, I can finally tell you which ones are worth your money (and which ones belong in the trash).",
      category: "Equipment",
      author: "Tony Rodriguez",
      date: "2025-01-05",
      readTime: "9 min read",
      views: 2156,
      likes: 178,
      comments: 32,
      featured: false,
      image: "/blog-images/pressure-washer-equipment.jpg",
      tags: ["equipment", "buying guide", "reviews", "recommendations"]
    },
    {
      id: 6,
      title: "The Day My Pressure Washer Died (And How Yours Won't)",
      excerpt: "Picture this: middle of the biggest job of the year, and my trusty pressure washer starts making sounds like a dying whale. Here's everything I learned about maintenance the expensive way.",
      category: "Maintenance",
      author: "Emma Davis",
      date: "2025-01-03",
      readTime: "6 min read",
      views: 1789,
      likes: 92,
      comments: 18,
      featured: false,
      image: "/blog-images/pressure-washer-maintenance.jpg",
      tags: ["maintenance", "equipment care", "troubleshooting", "prevention"]
    }
  ];

  const categories = [
    { name: "All", count: 6 },
    { name: "Residential", count: 1 },
    { name: "Commercial", count: 1 },
    { name: "Equipment", count: 1 },
    { name: "Seasonal", count: 1 },
    { name: "Tips", count: 1 },
    { name: "Maintenance", count: 1 }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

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

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-6xl font-bold text-white mb-6">
            PRESSURE WASHING
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              STORIES & TIPS
            </span>
          </h1>
          <p className="text-xl text-blue-200 mb-8 max-w-3xl mx-auto">
            Real stories, hard-earned wisdom, and practical advice from the trenches of professional pressure washing
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search stories, tips, and real experiences..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-blue-400/30 rounded-xl text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
              />
            </div>
          </div>

          {/* Blog Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-blue-400/20">
              <div className="text-3xl font-bold text-cyan-400 mb-2">{blogPosts.length}+</div>
              <div className="text-blue-200">Real Stories</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-blue-400/20">
              <div className="text-3xl font-bold text-cyan-400 mb-2">15+</div>
              <div className="text-blue-200">Years Experience</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-blue-400/20">
              <div className="text-3xl font-bold text-cyan-400 mb-2">1000+</div>
              <div className="text-blue-200">Jobs Completed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-4 mb-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category.name
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25'
                    : 'bg-white/10 text-blue-200 hover:bg-white/20 hover:text-white'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="px-4 mb-16">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Featured Stories</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <article key={post.id} className="group bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden border border-blue-400/20 hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105">
                  <div className="relative overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-cyan-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-blue-200 mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-blue-300 mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-blue-300">
                        <div className="flex items-center space-x-1">
                          <Eye className="w-4 h-4" />
                          <span>{post.views.toLocaleString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="w-4 h-4" />
                          <span>{post.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageCircle className="w-4 h-4" />
                          <span>{post.comments}</span>
                        </div>
                      </div>
                      <Link 
                        to={`/blog/${post.id}`}
                        className="flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
                      >
                        <span>Read Story</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Posts */}
      <section className="px-4 pb-16">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">More Stories & Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <article key={post.id} className="group bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border border-blue-400/20 hover:border-cyan-400/50 transition-all duration-300 hover:transform hover:scale-105">
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-black/50 text-white px-2 py-1 rounded-full text-xs">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-blue-200 mb-3 text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-blue-300 mb-3">
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 text-xs text-blue-300">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-3 h-3" />
                        <span>{post.views.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="w-3 h-3" />
                        <span>{post.likes}</span>
                      </div>
                    </div>
                    <Link 
                      to={`/blog/${post.id}`}
                      className="flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 text-sm font-medium transition-colors"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="px-4 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-sm rounded-2xl p-8 border border-cyan-400/30">
            <h2 className="text-3xl font-bold text-white mb-4">Never Miss a Story</h2>
            <p className="text-blue-200 mb-6">
              Get the latest pressure washing tips, real stories, and industry insights delivered straight to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/10 border border-blue-400/30 rounded-lg text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />
              <button className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Phone Popup */}
      {showPhonePopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md mx-4 text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Call WashNinjas</h3>
            <p className="text-4xl font-bold text-blue-600 mb-6">(123) 456-7890</p>
            <button
              onClick={() => setShowPhonePopup(false)}
              className="w-full bg-red-800 hover:bg-red-900 text-white py-3 px-6 rounded-lg font-medium transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogPage;

