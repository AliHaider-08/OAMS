import { Link, useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      title: 'Student Portal',
      description: 'Access your courses, track attendance, view grades, and manage your academic journey.',
      icon: '👨‍🎓',
      link: '/student',
      role: 'student',
      mockData: {
        name: 'John Student',
        email: 'john.student@oams.com',
        role: 'student',
        id: '2024001'
      },
      stats: ['12 Courses', '85% Attendance', '3.8 GPA']
    },
    {
      title: 'Faculty Dashboard',
      description: 'Manage courses, track student progress, and streamline your teaching workflow.',
      icon: '👨‍🏫',
      link: '/teacher',
      role: 'faculty',
      mockData: {
        name: 'Dr. John Doe',
        email: 'john.doe@oams.com',
        role: 'faculty',
        id: 'faculty001'
      },
      stats: ['6 Courses', '180 Students', '4.7 Rating']
    },
    {
      title: 'Admin Portal',
      description: 'Oversee institutional operations, manage users, and generate comprehensive reports.',
      icon: '⚙️',
      link: '/admin',
      role: 'admin',
      mockData: {
        name: 'Admin User',
        email: 'admin@oams.com',
        role: 'admin',
        id: 'admin001'
      },
      stats: ['1,200+ Users', '15 Departments', '98% Uptime']
    },
  ];

  const handleDirectAccess = (feature) => {
    // Check if user has visited before (has authentication history)
    const hasVisitedBefore = localStorage.getItem('oams_has_visited');
    
    if (!hasVisitedBefore) {
      // First time visitor - redirect to login
      navigate('/signin', { 
        state: { 
          intendedRole: feature.role,
          intendedPath: feature.link,
          showMessage: true
        } 
      });
    } else {
      // Returning user - allow direct access
      localStorage.setItem('oams_user', JSON.stringify(feature.mockData));
      navigate(feature.link);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-6 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium">
                🎓 Advanced Learning Management System
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Education with
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-accent-200 to-primary-200">
                OAMS Platform
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Empowering educational institutions with comprehensive attendance tracking, 
              grade management, and seamless learning experiences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signin"
                className="px-8 py-4 bg-white text-primary-600 rounded-lg font-bold hover:bg-primary-50 transition-all transform hover:scale-105 shadow-xl"
              >
                Sign In to Portal
              </Link>
              <Link
                to="/signup"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold hover:bg-white hover:text-primary-600 transition-all transform hover:scale-105"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-accent-400/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-primary-400/20 rounded-full blur-2xl"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-accent-300/20 rounded-full blur-lg"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: '15,000+', label: 'Active Students' },
            { number: '500+', label: 'Faculty Members' },
            { number: '1,200+', label: 'Courses' },
            { number: '99.9%', label: 'Uptime' }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard Cards Section */}
      <section className="py-16 container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary-900 mb-4">Access Your Portal</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your role to access personalized dashboard and tools designed for your needs
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              onClick={() => handleDirectAccess(feature)}
              className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden border border-primary-200"
            >
              {/* Card Header */}
              <div className="relative h-48 bg-gradient-to-br from-primary-500 to-primary-700 p-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative text-6xl z-10 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
              </div>
              
              {/* Card Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-primary-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                
                {/* Stats */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {feature.stats.map((stat, statIndex) => (
                    <span key={statIndex} className="px-3 py-1 bg-primary-50 text-primary-600 rounded-full text-sm font-medium">
                      {stat}
                    </span>
                  ))}
                </div>
                
                {/* Call to Action */}
                <div className="flex items-center justify-between">
                  <span className="text-primary-600 font-semibold group-hover:text-primary-700 transition-colors">
                    Access Portal →
                  </span>
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-600 group-hover:text-white transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-primary-900 mb-4">Why Choose OAMS?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive features designed to modernize educational management
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: '📊',
                title: 'Real-time Analytics',
                description: 'Track attendance, grades, and performance metrics with live dashboards and comprehensive reports.'
              },
              {
                icon: '🔐',
                title: 'Secure Access',
                description: 'Role-based authentication ensures data privacy and appropriate access levels for all users.'
              },
              {
                icon: '📱',
                title: 'Mobile Responsive',
                description: 'Access your portal from any device with our fully responsive and mobile-optimized interface.'
              },
              {
                icon: '🎯',
                title: 'Smart Insights',
                description: 'AI-powered analytics provide actionable insights for student performance and institutional improvement.'
              },
              {
                icon: '⚡',
                title: 'Lightning Fast',
                description: 'Optimized performance ensures quick loading times and smooth user experience across all features.'
              },
              {
                icon: '🌍',
                title: 'Global Standards',
                description: 'Complies with international educational standards and best practices for learning management.'
              }
            ].map((feature, index) => (
              <div key={index} className="flex gap-4 p-6 rounded-xl hover:bg-primary-50 transition-colors">
                <div className="text-4xl flex-shrink-0">{feature.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Institution?</h2>
          <p className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto">
            Join thousands of educational institutions already using OAMS to streamline their operations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="px-8 py-4 bg-white text-primary-600 rounded-lg font-bold hover:bg-primary-50 transition-all transform hover:scale-105 shadow-xl"
            >
              Get Started Free
            </Link>
            <Link
              to="/about"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold hover:bg-white hover:text-primary-600 transition-all transform hover:scale-105"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
