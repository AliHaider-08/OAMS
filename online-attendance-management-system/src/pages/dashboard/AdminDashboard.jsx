import { useState, useEffect } from 'react';

export default function AdminDashboard() {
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
      title: 'Total Teachers',
      value: '0',
      change: '+0',
      changeType: 'positive',
      icon: '👨‍🏫',
      color: 'bg-green-50 text-green-600 border-green-200',
    },
    {
      title: 'Active Classes',
      value: '0',
      change: '+0',
      changeType: 'positive',
      icon: '📚',
      color: 'bg-purple-50 text-purple-600 border-purple-200',
    },
    {
      title: 'Departments',
      value: '0',
      change: '0',
      changeType: 'neutral',
      icon: '🏢',
      color: 'bg-yellow-50 text-yellow-600 border-yellow-200',
    },
  ]);

  const [recentActivities, setRecentActivities] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [departmentStats, setDepartmentStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch admin dashboard data
    const fetchAdminData = async () => {
      try {
        setLoading(true);
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock dynamic data
        const mockStats = [
          {
            title: 'Total Students',
            value: Math.floor(Math.random() * 500) + 1000,
            change: `+${Math.floor(Math.random() * 50) + 20}`,
            changeType: 'positive',
            icon: '👥',
            color: 'bg-blue-50 text-blue-600 border-blue-200',
          },
          {
            title: 'Total Teachers',
            value: Math.floor(Math.random() * 30) + 50,
            change: `+${Math.floor(Math.random() * 5) + 1}`,
            changeType: 'positive',
            icon: '👨‍🏫',
            color: 'bg-green-50 text-green-600 border-green-200',
          },
          {
            title: 'Active Classes',
            value: Math.floor(Math.random() * 50) + 120,
            change: `+${Math.floor(Math.random() * 15) + 5}`,
            changeType: 'positive',
            icon: '📚',
            color: 'bg-purple-50 text-purple-600 border-purple-200',
          },
          {
            title: 'Departments',
            value: Math.floor(Math.random() * 3) + 6,
            change: Math.random() > 0.8 ? '+1' : '0',
            changeType: Math.random() > 0.8 ? 'positive' : 'neutral',
            icon: '🏢',
            color: 'bg-yellow-50 text-yellow-600 border-yellow-200',
          },
        ];

        const mockActivities = [
          { 
            id: 1, 
            type: 'teacher', 
            action: 'New teacher registered', 
            details: `Dr. ${['Sarah Johnson', 'Mike Chen', 'Emily Davis', 'John Wilson'][Math.floor(Math.random() * 4)]} - ${['Computer Science', 'Mathematics', 'Physics', 'Chemistry'][Math.floor(Math.random() * 4)]}`,
            time: `${Math.floor(Math.random() * 24) + 1} hours ago`,
            icon: '👨‍🏫'
          },
          { 
            id: 2, 
            type: 'student', 
            action: 'Student enrollment completed', 
            details: `${Math.floor(Math.random() * 30) + 10} new students enrolled this week`,
            time: `${Math.floor(Math.random() * 48) + 1} hours ago`,
            icon: '👥'
          },
          { 
            id: 3, 
            type: 'class', 
            action: 'New class created', 
            details: `${['Advanced Algorithms', 'Data Structures', 'Web Development', 'Machine Learning'][Math.floor(Math.random() * 4)]} - ${['Spring 2024', 'Fall 2024', 'Summer 2024'][Math.floor(Math.random() * 3)]}`,
            time: `${Math.floor(Math.random() * 72) + 1} hours ago`,
            icon: '📚'
          },
          { 
            id: 4, 
            type: 'system', 
            action: 'System maintenance completed', 
            details: 'Database optimization and security updates',
            time: `${Math.floor(Math.random() * 168) + 1} hours ago`,
            icon: '⚙️'
          },
        ];

        const mockEvents = [
          {
            id: 1,
            title: 'Faculty Meeting',
            date: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            time: '10:00 AM',
            attendees: Math.floor(Math.random() * 30) + 20,
            type: 'meeting'
          },
          {
            id: 2,
            title: 'Student Orientation',
            date: new Date(Date.now() + Math.random() * 14 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            time: '2:00 PM',
            attendees: Math.floor(Math.random() * 100) + 50,
            type: 'orientation'
          },
          {
            id: 3,
            title: 'Board Review',
            date: new Date(Date.now() + Math.random() * 21 * 24 * 60 * 60 * 1000).toLocaleDateString(),
            time: '3:00 PM',
            attendees: Math.floor(Math.random() * 15) + 10,
            type: 'review'
          },
        ];

        const mockDepartmentStats = [
          {
            name: 'Computer Science',
            students: Math.floor(Math.random() * 200) + 300,
            teachers: Math.floor(Math.random() * 10) + 15,
            classes: Math.floor(Math.random() * 20) + 30,
            growth: `+${Math.floor(Math.random() * 15) + 5}%`
          },
          {
            name: 'Mathematics',
            students: Math.floor(Math.random() * 150) + 250,
            teachers: Math.floor(Math.random() * 8) + 12,
            classes: Math.floor(Math.random() * 15) + 25,
            growth: `+${Math.floor(Math.random() * 10) + 3}%`
          },
          {
            name: 'Physics',
            students: Math.floor(Math.random() * 100) + 150,
            teachers: Math.floor(Math.random() * 6) + 8,
            classes: Math.floor(Math.random() * 12) + 18,
            growth: `+${Math.floor(Math.random() * 8) + 2}%`
          },
          {
            name: 'Chemistry',
            students: Math.floor(Math.random() * 120) + 180,
            teachers: Math.floor(Math.random() * 7) + 10,
            classes: Math.floor(Math.random() * 14) + 20,
            growth: `+${Math.floor(Math.random() * 12) + 4}%`
          },
        ];

        setStats(mockStats);
        setRecentActivities(mockActivities);
        setUpcomingEvents(mockEvents);
        setDepartmentStats(mockDepartmentStats);
      } catch (error) {
        console.error('Error fetching admin dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
    
    // Set up real-time updates (every 30 seconds)
    const interval = setInterval(fetchAdminData, 30000);
    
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

  const getActivityColor = (type) => {
    switch (type) {
      case 'teacher': return 'bg-green-100 text-green-800';
      case 'student': return 'bg-blue-100 text-blue-800';
      case 'class': return 'bg-purple-100 text-purple-800';
      case 'system': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'meeting': return 'bg-blue-100 text-blue-800';
      case 'orientation': return 'bg-green-100 text-green-800';
      case 'review': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-primary-900">Admin Dashboard</h1>
          <p className="text-gray-600">System overview and management insights.</p>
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
                <p className={`text-sm mt-1 ${
                  stat.changeType === 'positive' ? 'text-green-600' : 
                  stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {stat.change}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <span className="text-2xl">{stat.icon}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Recent Activities</h2>
        <div className="space-y-4">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-4">
                <span className="text-2xl">{activity.icon}</span>
                <div>
                  <p className="font-medium text-primary-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.details}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getActivityColor(activity.type)}`}>
                  {activity.type}
                </span>
                <p className="text-sm text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Upcoming Events</h2>
        <div className="space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-primary-900">{event.title}</p>
                <p className="text-sm text-gray-600">{event.date} at {event.time}</p>
              </div>
              <div className="text-right">
                <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${getEventTypeColor(event.type)}`}>
                  {event.type}
                </span>
                <p className="text-sm text-gray-500 mt-1">{event.attendees} attendees</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Department Statistics */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Department Statistics</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-700">Department</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Students</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Teachers</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Classes</th>
                <th className="text-left py-3 px-4 font-medium text-gray-700">Growth</th>
              </tr>
            </thead>
            <tbody>
              {departmentStats.map((dept, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-primary-900">{dept.name}</td>
                  <td className="py-3 px-4 text-gray-600">{dept.students}</td>
                  <td className="py-3 px-4 text-gray-600">{dept.teachers}</td>
                  <td className="py-3 px-4 text-gray-600">{dept.classes}</td>
                  <td className="py-3 px-4">
                    <span className="text-green-600 font-medium">{dept.growth}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <button className="p-4 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <span className="text-2xl mb-2 block">👤</span>
          <span className="text-sm font-medium text-primary-900">Add User</span>
        </button>
        <button className="p-4 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <span className="text-2xl mb-2 block">📊</span>
          <span className="text-sm font-medium text-primary-900">Generate Report</span>
        </button>
        <button className="p-4 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <span className="text-2xl mb-2 block">⚙️</span>
          <span className="text-sm font-medium text-primary-900">Settings</span>
        </button>
        <button className="p-4 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <span className="text-2xl mb-2 block">📧</span>
          <span className="text-sm font-medium text-primary-900">Send Notice</span>
        </button>
      </div>
    </div>
  );
}
