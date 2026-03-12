import { useState } from 'react';

export default function Classes() {
  const [selectedView, setSelectedView] = useState('schedule');

  const classes = [
    {
      id: 'CS101',
      name: 'Computer Science 101',
      code: 'CS101',
      semester: 'Spring 2024',
      students: 45,
      schedule: 'Mon, Wed, Fri - 9:00 AM',
      room: 'Lab 201',
      credits: 3,
      status: 'active'
    },
    {
      id: 'DS201',
      name: 'Data Structures 201',
      code: 'DS201',
      semester: 'Spring 2024',
      students: 38,
      schedule: 'Tue, Thu - 11:00 AM',
      room: 'Room 105',
      credits: 4,
      status: 'active'
    },
    {
      id: 'AL301',
      name: 'Algorithm Design 301',
      code: 'AL301',
      semester: 'Spring 2024',
      students: 32,
      schedule: 'Mon, Wed - 2:00 PM',
      room: 'Lab 203',
      credits: 4,
      status: 'active'
    },
    {
      id: 'WD401',
      name: 'Web Development 401',
      code: 'WD401',
      semester: 'Spring 2024',
      students: 41,
      schedule: 'Thu, Fri - 4:00 PM',
      room: 'Room 108',
      credits: 3,
      status: 'active'
    },
  ];

  const weeklySchedule = [
    { day: 'Monday', classes: ['CS101', 'AL301'] },
    { day: 'Tuesday', classes: ['DS201'] },
    { day: 'Wednesday', classes: ['CS101', 'AL301'] },
    { day: 'Thursday', classes: ['DS201', 'WD401'] },
    { day: 'Friday', classes: ['CS101', 'WD401'] },
    { day: 'Saturday', classes: [] },
    { day: 'Sunday', classes: [] },
  ];

  const upcomingAssignments = [
    { id: 1, class: 'CS101', title: 'Mid-term Project', dueDate: '2024-03-15', type: 'Project' },
    { id: 2, class: 'DS201', title: 'Assignment 5', dueDate: '2024-03-12', type: 'Assignment' },
    { id: 3, class: 'AL301', title: 'Quiz 3', dueDate: '2024-03-10', type: 'Quiz' },
    { id: 4, class: 'WD401', title: 'Final Project', dueDate: '2024-03-20', type: 'Project' },
  ];

  const getClassSchedule = (classCode) => {
    const classInfo = classes.find(c => c.code === classCode);
    return classInfo ? classInfo.schedule : '';
  };

  const getStatusColor = (status) => {
    if (status === 'active') return 'bg-green-100 text-green-800';
    if (status === 'completed') return 'bg-gray-100 text-gray-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  const getTypeColor = (type) => {
    if (type === 'Project') return 'bg-purple-100 text-purple-800';
    if (type === 'Quiz') return 'bg-blue-100 text-blue-800';
    return 'bg-yellow-100 text-yellow-800';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-900">My Classes</h1>
        <p className="text-gray-600">Manage your classes and schedules</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Classes</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">{classes.length}</p>
              <p className="text-sm text-gray-500 mt-1">This semester</p>
            </div>
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Students</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">
                {classes.reduce((acc, curr) => acc + curr.students, 0)}
              </p>
              <p className="text-sm text-gray-500 mt-1">Across all classes</p>
            </div>
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Credits</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">
                {classes.reduce((acc, curr) => acc + curr.credits, 0)}
              </p>
              <p className="text-sm text-gray-500 mt-1">Teaching credits</p>
            </div>
            <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Office Hours</p>
              <p className="text-xl font-bold text-primary-900 mt-2">8 hrs</p>
              <p className="text-sm text-gray-500 mt-1">This week</p>
            </div>
            <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* View Toggle */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex space-x-4">
          <button
            onClick={() => setSelectedView('schedule')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedView === 'schedule'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Weekly Schedule
          </button>
          <button
            onClick={() => setSelectedView('classes')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedView === 'classes'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Class List
          </button>
          <button
            onClick={() => setSelectedView('assignments')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedView === 'assignments'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Assignments
          </button>
        </div>
      </div>

      {/* Content based on selected view */}
      {selectedView === 'schedule' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Weekly Schedule</h2>
          <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
            {weeklySchedule.map((day) => (
              <div key={day.day} className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-primary-900 mb-3">{day.day}</h3>
                <div className="space-y-2">
                  {day.classes.length > 0 ? (
                    day.classes.map((classCode) => {
                      const classInfo = classes.find(c => c.code === classCode);
                      return (
                        <div key={classCode} className="bg-primary-50 rounded p-2">
                          <p className="text-xs font-medium text-primary-900">{classCode}</p>
                          <p className="text-xs text-gray-600">{classInfo?.schedule.split(' - ')[1]}</p>
                          <p className="text-xs text-gray-500">{classInfo?.room}</p>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-xs text-gray-400 italic">No classes</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {selectedView === 'classes' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Class List</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Students</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Schedule</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credits</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {classes.map((class_) => (
                  <tr key={class_.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-900">
                      {class_.code}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {class_.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {class_.students}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {class_.schedule}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {class_.room}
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
                      <button className="text-blue-600 hover:text-blue-900 font-medium">
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedView === 'assignments' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Upcoming Assignments</h2>
          <div className="space-y-4">
            {upcomingAssignments.map((assignment) => (
              <div key={assignment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    assignment.type === 'Project' ? 'bg-purple-100' :
                    assignment.type === 'Quiz' ? 'bg-blue-100' : 'bg-yellow-100'
                  }`}>
                    <span className="text-lg">
                      {assignment.type === 'Project' ? '📁' :
                       assignment.type === 'Quiz' ? '📝' : '📋'}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-primary-900">{assignment.title}</h3>
                    <p className="text-xs text-gray-500">{assignment.class} • Due: {assignment.dueDate}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(assignment.type)}`}>
                    {assignment.type}
                  </span>
                  <button className="text-primary-600 hover:text-primary-900 text-sm font-medium">
                    Manage
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="flex items-center justify-center px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Class
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Schedule Office Hours
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-white border border-gray-300 text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email Students
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-white border border-gray-300 text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export Schedule
          </button>
        </div>
      </div>
    </div>
  );
}
