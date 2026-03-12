import { useState } from 'react';

export default function Classes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const classes = [
    {
      id: 1,
      code: 'CS101',
      name: 'Introduction to Computer Science',
      department: 'Computer Science',
      teacher: 'Dr. John Doe',
      teacherEmail: 'john.doe@university.edu',
      students: 45,
      capacity: 50,
      schedule: 'Mon, Wed, Fri - 9:00 AM',
      room: 'Lab 201',
      credits: 3,
      status: 'active',
      semester: 'Spring 2024',
      startDate: '2024-01-15',
      endDate: '2024-05-15'
    },
    {
      id: 2,
      code: 'CS201',
      name: 'Data Structures and Algorithms',
      department: 'Computer Science',
      teacher: 'Dr. Sarah Johnson',
      teacherEmail: 'sarah.johnson@university.edu',
      students: 38,
      capacity: 40,
      schedule: 'Tue, Thu - 11:00 AM',
      room: 'Room 105',
      credits: 4,
      status: 'active',
      semester: 'Spring 2024',
      startDate: '2024-01-15',
      endDate: '2024-05-15'
    },
    {
      id: 3,
      code: 'MATH301',
      name: 'Advanced Calculus',
      department: 'Mathematics',
      teacher: 'Prof. Michael Brown',
      teacherEmail: 'michael.brown@university.edu',
      students: 32,
      capacity: 35,
      schedule: 'Mon, Wed - 2:00 PM',
      room: 'Room 203',
      credits: 4,
      status: 'active',
      semester: 'Spring 2024',
      startDate: '2024-01-15',
      endDate: '2024-05-15'
    },
    {
      id: 4,
      code: 'PHYS201',
      name: 'Quantum Physics',
      department: 'Physics',
      teacher: 'Dr. Emily Davis',
      teacherEmail: 'emily.davis@university.edu',
      students: 25,
      capacity: 30,
      schedule: 'Tue, Thu - 10:00 AM',
      room: 'Lab 301',
      credits: 3,
      status: 'active',
      semester: 'Spring 2024',
      startDate: '2024-01-15',
      endDate: '2024-05-15'
    },
    {
      id: 5,
      code: 'CHEM101',
      name: 'General Chemistry',
      department: 'Chemistry',
      teacher: 'Prof. Robert Wilson',
      teacherEmail: 'robert.wilson@university.edu',
      students: 28,
      capacity: 30,
      schedule: 'Mon, Wed, Fri - 1:00 PM',
      room: 'Lab 102',
      credits: 3,
      status: 'completed',
      semester: 'Fall 2023',
      startDate: '2023-09-01',
      endDate: '2023-12-15'
    },
    {
      id: 6,
      code: 'ENG201',
      name: 'Business Communication',
      department: 'English',
      teacher: 'Dr. Lisa Anderson',
      teacherEmail: 'lisa.anderson@university.edu',
      students: 40,
      capacity: 45,
      schedule: 'Thu, Fri - 3:00 PM',
      room: 'Room 108',
      credits: 2,
      status: 'upcoming',
      semester: 'Summer 2024',
      startDate: '2024-06-01',
      endDate: '2024-08-15'
    },
  ];

  const departments = ['all', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'English'];
  const statuses = ['all', 'active', 'completed', 'upcoming', 'cancelled'];

  const filteredClasses = classes.filter(class_ => {
    const matchesSearch = class_.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         class_.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         class_.teacher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || class_.department === selectedDepartment;
    const matchesStatus = selectedStatus === 'all' || class_.status === selectedStatus;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const getStatusColor = (status) => {
    if (status === 'active') return 'bg-green-100 text-green-800';
    if (status === 'completed') return 'bg-gray-100 text-gray-800';
    if (status === 'upcoming') return 'bg-blue-100 text-blue-800';
    if (status === 'cancelled') return 'bg-red-100 text-red-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  const getEnrollmentColor = (enrollment, capacity) => {
    const percentage = (enrollment / capacity) * 100;
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 75) return 'text-yellow-600';
    return 'text-green-600';
  };

  const stats = {
    total: classes.length,
    active: classes.filter(c => c.status === 'active').length,
    completed: classes.filter(c => c.status === 'completed').length,
    upcoming: classes.filter(c => c.status === 'upcoming').length,
    totalStudents: classes.reduce((acc, c) => acc + c.students, 0),
    totalCapacity: classes.reduce((acc, c) => acc + c.capacity, 0)
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-900">Class Management</h1>
        <p className="text-gray-600">Manage academic classes and schedules</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600">Total Classes</p>
              <p className="text-xl font-bold text-primary-900 mt-1">{stats.total}</p>
            </div>
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
              <span className="text-lg">📚</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600">Active</p>
              <p className="text-xl font-bold text-green-600 mt-1">{stats.active}</p>
            </div>
            <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
              <span className="text-lg">🟢</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600">Completed</p>
              <p className="text-xl font-bold text-gray-600 mt-1">{stats.completed}</p>
            </div>
            <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center">
              <span className="text-lg">✅</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600">Upcoming</p>
              <p className="text-xl font-bold text-blue-600 mt-1">{stats.upcoming}</p>
            </div>
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
              <span className="text-lg">📅</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600">Total Students</p>
              <p className="text-xl font-bold text-purple-600 mt-1">{stats.totalStudents}</p>
            </div>
            <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center">
              <span className="text-lg">👥</span>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-gray-600">Enrollment Rate</p>
              <p className="text-xl font-bold text-orange-600 mt-1">
                {Math.round((stats.totalStudents / stats.totalCapacity) * 100)}%
              </p>
            </div>
            <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center">
              <span className="text-lg">📊</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-4 lg:space-y-0">
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full lg:w-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search classes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-64 px-4 py-2 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
              <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>
                  {dept === 'all' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add Class
          </button>
        </div>
      </div>

      {/* Classes Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Schedule</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Enrollment</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credits</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredClasses.map((class_) => (
                <tr key={class_.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="text-sm font-medium text-primary-900">{class_.code}</p>
                      <p className="text-xs text-gray-500">{class_.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {class_.department}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{class_.teacher}</p>
                      <p className="text-xs text-gray-500">{class_.teacherEmail}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {class_.schedule}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {class_.room}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm font-medium ${getEnrollmentColor(class_.students, class_.capacity)}`}>
                        {class_.students}/{class_.capacity}
                      </span>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${
                            (class_.students / class_.capacity) >= 0.9 ? 'bg-red-500' :
                            (class_.students / class_.capacity) >= 0.75 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${(class_.students / class_.capacity) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {class_.credits}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(class_.status)}`}>
                      {class_.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-primary-600 hover:text-primary-900 font-medium mr-3">
                      View
                    </button>
                    <button className="text-blue-600 hover:text-blue-900 font-medium mr-3">
                      Edit
                    </button>
                    <button className="text-red-600 hover:text-red-900 font-medium">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center justify-center px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export Schedule
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            View Calendar
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-white border border-gray-300 text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email Teachers
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-white border border-gray-300 text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Analytics
          </button>
        </div>
      </div>
    </div>
  );
}
