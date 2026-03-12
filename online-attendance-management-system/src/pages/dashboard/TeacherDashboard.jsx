import { useState, useEffect } from 'react';

export default function TeacherDashboard() {
  const [stats, setStats] = useState([
    {
      title: 'Total Students',
      value: '0',
      change: '+0',
      changeType: 'positive',
      icon: '👥',
      color: 'bg-blue-50 text-blue-600 border-blue-200',
    },
    {
      title: 'Classes Today',
      value: '0',
      change: '0 completed',
      changeType: 'neutral',
      icon: '📚',
      color: 'bg-green-50 text-green-600 border-green-200',
    },
    {
      title: 'Pending Reviews',
      value: '0',
      change: '+0 new',
      changeType: 'positive',
      icon: '⭐',
      color: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    },
    {
      title: 'Average Rating',
      value: '0.0',
      change: '+0.0',
      changeType: 'positive',
      icon: '📊',
      color: 'bg-purple-50 text-purple-600 border-purple-200',
    },
  ]);

  const [todaySchedule, setTodaySchedule] = useState([]);
  const [recentReviews, setRecentReviews] = useState([]);
  const [pendingTasks, setPendingTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch dashboard data
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock dynamic data
        const mockStats = [
          {
            title: 'Total Students',
            value: Math.floor(Math.random() * 200) + 100,
            change: `+${Math.floor(Math.random() * 20) + 5}`,
            changeType: 'positive',
            icon: '👥',
            color: 'bg-blue-50 text-blue-600 border-blue-200',
          },
          {
            title: 'Classes Today',
            value: Math.floor(Math.random() * 6) + 2,
            change: `${Math.floor(Math.random() * 3) + 1} completed`,
            changeType: 'neutral',
            icon: '📚',
            color: 'bg-green-50 text-green-600 border-green-200',
          },
          {
            title: 'Pending Reviews',
            value: Math.floor(Math.random() * 30) + 10,
            change: `+${Math.floor(Math.random() * 10) + 1} new`,
            changeType: 'positive',
            icon: '⭐',
            color: 'bg-yellow-50 text-yellow-600 border-yellow-200',
          },
          {
            title: 'Average Rating',
            value: (Math.random() * 1.5 + 3.5).toFixed(1),
            change: `+${(Math.random() * 0.5).toFixed(1)}`,
            changeType: 'positive',
            icon: '📊',
            color: 'bg-purple-50 text-purple-600 border-purple-200',
          },
        ];

        const mockSchedule = [
          { id: 1, subject: 'Computer Science', time: '9:00 AM', room: 'Lab 201', type: 'Lecture', status: Math.random() > 0.5 ? 'completed' : 'upcoming' },
          { id: 2, subject: 'Data Structures', time: '11:00 AM', room: 'Room 105', type: 'Lecture', status: Math.random() > 0.5 ? 'completed' : 'upcoming' },
          { id: 3, subject: 'Algorithm Design', time: '2:00 PM', room: 'Lab 203', type: 'Lab', status: Math.random() > 0.5 ? 'completed' : 'upcoming' },
          { id: 4, subject: 'Web Development', time: '4:00 PM', room: 'Room 108', type: 'Tutorial', status: 'upcoming' },
        ];

        const mockReviews = [
          { 
            id: 1, 
            student: 'Alice Johnson', 
            subject: 'Computer Science',
            rating: Math.floor(Math.random() * 2) + 4,
            comment: 'Excellent teaching style! Very clear explanations.',
            date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
          },
          { 
            id: 2, 
            student: 'Bob Smith', 
            subject: 'Data Structures',
            rating: Math.floor(Math.random() * 2) + 4,
            comment: 'Great examples and practical applications.',
            date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
          },
          { 
            id: 3, 
            student: 'Carol Davis', 
            subject: 'Algorithm Design',
            rating: Math.floor(Math.random() * 2) + 4,
            comment: 'Very helpful and responsive to questions.',
            date: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
          },
        ];

        const mockTasks = [
          { id: 1, title: 'Grade Assignment 3', subject: 'Computer Science', due: 'Today', priority: 'high' },
          { id: 2, title: 'Update Lecture Notes', subject: 'Data Structures', due: 'Tomorrow', priority: 'medium' },
          { id: 3, title: 'Review Lab Reports', subject: 'Algorithm Design', due: 'This Week', priority: 'low' },
          { id: 4, title: 'Prepare Quiz Questions', subject: 'Web Development', due: 'Next Week', priority: 'medium' },
        ];

        setStats(mockStats);
        setTodaySchedule(mockSchedule);
        setRecentReviews(mockReviews);
        setPendingTasks(mockTasks);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
    
    // Set up real-time updates (every 30 seconds)
    const interval = setInterval(fetchDashboardData, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setLoading(true);
    // Refetch data
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const getPriorityColor = (priority) => {
    if (priority === 'high') return 'bg-red-100 text-red-800';
    if (priority === 'medium') return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    ));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-primary-900">Teacher Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's your teaching overview.</p>
        </div>
        <button
          onClick={handleRefresh}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Refresh
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-primary-900 mt-1">{stat.value}</p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-gray-600'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                <span className="text-xl">{stat.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Today's Schedule</h2>
          <div className="space-y-3">
            {todaySchedule.map((class_) => (
              <div key={class_.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    class_.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'
                  }`}></div>
                  <div>
                    <p className="text-sm font-medium text-primary-900">{class_.subject}</p>
                    <p className="text-xs text-gray-500">{class_.time} • {class_.room}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    class_.type === 'Lecture' ? 'bg-blue-100 text-blue-800' :
                    class_.type === 'Lab' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'
                  }`}>
                    {class_.type}
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    class_.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {class_.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Pending Tasks</h2>
          <div className="space-y-3">
            {pendingTasks.map((task) => (
              <div key={task.id} className="border-l-4 border-primary-500 pl-4 py-2">
                <p className="text-sm font-medium text-primary-900">{task.task}</p>
                <p className="text-xs text-gray-500">{task.subject}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500">Due: {task.dueDate}</span>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Student Reviews */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Recent Student Reviews</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentReviews.map((review) => (
            <div key={review.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-primary-900">{review.student}</h3>
                <div className="flex">
                  {renderStars(review.rating)}
                </div>
              </div>
              <p className="text-xs text-gray-500 mb-2">{review.subject}</p>
              <p className="text-sm text-gray-600 mb-2">"{review.comment}"</p>
              <p className="text-xs text-gray-400">{review.date}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <button className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            View All Reviews →
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center justify-center px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            Mark Attendance
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Upload Marks
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-white border border-gray-300 text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            View Reviews
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-white border border-gray-300 text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Generate Report
          </button>
        </div>
      </div>
    </div>
  );
}
