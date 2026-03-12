export default function Progress() {
  const semesterProgress = [
    { semester: 'Semester 1', gpa: 3.2, credits: 18, status: 'completed' },
    { semester: 'Semester 2', gpa: 3.5, credits: 20, status: 'completed' },
    { semester: 'Semester 3', gpa: 3.4, credits: 19, status: 'completed' },
    { semester: 'Semester 4', gpa: 3.7, credits: 20, status: 'completed' },
    { semester: 'Semester 5', gpa: 3.6, credits: 18, status: 'current' },
    { semester: 'Semester 6', gpa: 0, credits: 0, status: 'upcoming' },
  ];

  const skillsProgress = [
    { name: 'Programming', level: 85, trend: 'up' },
    { name: 'Mathematics', level: 78, trend: 'stable' },
    { name: 'Communication', level: 72, trend: 'up' },
    { name: 'Problem Solving', level: 88, trend: 'up' },
    { name: 'Teamwork', level: 90, trend: 'stable' },
    { name: 'Research', level: 65, trend: 'down' },
  ];

  const achievements = [
    { 
      title: 'Dean\'s List', 
      description: 'Achieved GPA of 3.5+ in Semester 4', 
      date: '2024-01', 
      icon: '🏆',
      type: 'academic'
    },
    { 
      title: 'Programming Contest', 
      description: '3rd place in University Coding Competition', 
      date: '2023-11', 
      icon: '💻',
      type: 'competition'
    },
    { 
      title: 'Perfect Attendance', 
      description: '100% attendance in Mathematics', 
      date: '2023-10', 
      icon: '📚',
      type: 'attendance'
    },
    { 
      title: 'Research Publication', 
      description: 'Co-authored paper on Machine Learning', 
      date: '2023-09', 
      icon: '📄',
      type: 'research'
    },
  ];

  const goals = [
    { 
      title: 'Improve GPA to 3.8', 
      target: 3.8, 
      current: 3.6, 
      deadline: '2024-05',
      priority: 'high'
    },
    { 
      title: 'Complete Research Project', 
      target: 100, 
      current: 75, 
      deadline: '2024-04',
      priority: 'medium'
    },
    { 
      title: 'Learn Advanced Python', 
      target: 100, 
      current: 60, 
      deadline: '2024-06',
      priority: 'low'
    },
  ];

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-blue-500';
    if (percentage >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return '📈';
    if (trend === 'down') return '📉';
    return '➡️';
  };

  const getPriorityColor = (priority) => {
    if (priority === 'high') return 'bg-red-100 text-red-800';
    if (priority === 'medium') return 'bg-yellow-100 text-yellow-800';
    return 'bg-green-100 text-green-800';
  };

  const cumulativeGPA = semesterProgress
    .filter(s => s.status === 'completed')
    .reduce((acc, curr, _, arr) => acc + (curr.gpa * curr.credits), 0) / 
    semesterProgress
      .filter(s => s.status === 'completed')
      .reduce((acc, curr) => acc + curr.credits, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-900">Academic Progress</h1>
        <p className="text-gray-600">Track your overall academic journey and achievements</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Cumulative GPA</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">{cumulativeGPA.toFixed(2)}</p>
              <p className="text-sm text-gray-500 mt-1">Overall</p>
            </div>
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-green-600">🎯</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Credits</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">
                {semesterProgress.filter(s => s.status === 'completed').reduce((acc, curr) => acc + curr.credits, 0)}
              </p>
              <p className="text-sm text-gray-500 mt-1">Completed</p>
            </div>
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Achievements</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">{achievements.length}</p>
              <p className="text-sm text-gray-500 mt-1">Total</p>
            </div>
            <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center">
              <span className="text-2xl">🏆</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Current Semester</p>
              <p className="text-xl font-bold text-primary-900 mt-2">Semester 5</p>
              <p className="text-sm text-gray-500 mt-1">In Progress</p>
            </div>
            <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Semester Progress */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Semester Progress</h2>
          <div className="space-y-4">
            {semesterProgress.map((semester, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">{semester.semester}</span>
                    <span className="text-sm text-gray-600">
                      {semester.gpa > 0 ? `GPA: ${semester.gpa}` : 'N/A'}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        semester.status === 'completed' ? 'bg-green-500' :
                        semester.status === 'current' ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                      style={{ width: semester.status === 'completed' ? '100%' : semester.status === 'current' ? '60%' : '0%' }}
                    ></div>
                  </div>
                </div>
                <span className={`ml-3 px-2 py-1 text-xs font-medium rounded-full ${
                  semester.status === 'completed' ? 'bg-green-100 text-green-800' :
                  semester.status === 'current' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {semester.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Development */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Skills Development</h2>
          <div className="space-y-4">
            {skillsProgress.map((skill, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900">{skill.name}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">{skill.level}%</span>
                    <span className="text-lg">{getTrendIcon(skill.trend)}</span>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getProgressColor(skill.level)}`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Goals */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Academic Goals</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {goals.map((goal, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-primary-900">{goal.title}</h3>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(goal.priority)}`}>
                  {goal.priority}
                </span>
              </div>
              <div className="mb-2">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span>Progress</span>
                  <span>{goal.current}/{goal.target}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="h-2 rounded-full bg-blue-500"
                    style={{ width: `${(goal.current / goal.target) * 100}%` }}
                  ></div>
                </div>
              </div>
              <p className="text-xs text-gray-500">Deadline: {goal.deadline}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Recent Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <div className="text-3xl mb-2">{achievement.icon}</div>
              <h3 className="text-sm font-medium text-primary-900 mb-1">{achievement.title}</h3>
              <p className="text-xs text-gray-600 mb-2">{achievement.description}</p>
              <span className="text-xs text-gray-500">{achievement.date}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button className="flex items-center justify-center px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Set New Goals
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Progress Report
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-white border border-gray-300 text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Career Counseling
          </button>
        </div>
      </div>
    </div>
  );
}
