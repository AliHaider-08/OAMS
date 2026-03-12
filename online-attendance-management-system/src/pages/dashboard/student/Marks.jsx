export default function Marks() {
  const marksData = [
    { 
      subject: 'Mathematics', 
      midterm: 85, 
      final: 88, 
      assignment: 90, 
      total: 87.7, 
      grade: 'A',
      credits: 4,
      status: 'completed'
    },
    { 
      subject: 'Physics', 
      midterm: 78, 
      final: 82, 
      assignment: 85, 
      total: 81.7, 
      grade: 'B+',
      credits: 4,
      status: 'completed'
    },
    { 
      subject: 'Chemistry', 
      midterm: 92, 
      final: 88, 
      assignment: 94, 
      total: 91.3, 
      grade: 'A+',
      credits: 4,
      status: 'completed'
    },
    { 
      subject: 'Computer Science', 
      midterm: 88, 
      final: 0, 
      assignment: 85, 
      total: 0, 
      grade: 'N/A',
      credits: 3,
      status: 'pending'
    },
    { 
      subject: 'English', 
      midterm: 75, 
      final: 78, 
      assignment: 80, 
      total: 77.7, 
      grade: 'B',
      credits: 3,
      status: 'completed'
    },
    { 
      subject: 'Physical Education', 
      midterm: 95, 
      final: 92, 
      assignment: 0, 
      total: 93.5, 
      grade: 'A+',
      credits: 2,
      status: 'completed'
    },
  ];

  const getGradeColor = (grade) => {
    if (grade === 'A+') return 'text-green-600 bg-green-50';
    if (grade === 'A') return 'text-green-600 bg-green-50';
    if (grade === 'B+') return 'text-blue-600 bg-blue-50';
    if (grade === 'B') return 'text-blue-600 bg-blue-50';
    if (grade === 'C+') return 'text-yellow-600 bg-yellow-50';
    if (grade === 'C') return 'text-yellow-600 bg-yellow-50';
    return 'text-gray-600 bg-gray-50';
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const completedSubjects = marksData.filter(subject => subject.status === 'completed');
  const averageMarks = completedSubjects.reduce((acc, curr) => acc + curr.total, 0) / completedSubjects.length;
  const totalCredits = completedSubjects.reduce((acc, curr) => acc + curr.credits, 0);
  const gpa = completedSubjects.reduce((acc, curr) => {
    let points = 0;
    if (curr.grade === 'A+') points = 4.0;
    else if (curr.grade === 'A') points = 4.0;
    else if (curr.grade === 'B+') points = 3.5;
    else if (curr.grade === 'B') points = 3.0;
    else if (curr.grade === 'C+') points = 2.5;
    else if (curr.grade === 'C') points = 2.0;
    return acc + (points * curr.credits);
  }, 0) / totalCredits;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-900">Academic Performance</h1>
        <p className="text-gray-600">Track your marks and academic progress</p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average Marks</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">{averageMarks.toFixed(1)}</p>
              <p className="text-sm text-gray-500 mt-1">Out of 100</p>
            </div>
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">GPA</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">{gpa.toFixed(2)}</p>
              <p className="text-sm text-gray-500 mt-1">Out of 4.0</p>
            </div>
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-green-600">🎯</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Completed</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">{completedSubjects.length}</p>
              <p className="text-sm text-gray-500 mt-1">Out of {marksData.length} subjects</p>
            </div>
            <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Credits</p>
              <p className="text-3xl font-bold text-primary-900 mt-2">{totalCredits}</p>
              <p className="text-sm text-gray-500 mt-1">This semester</p>
            </div>
            <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Marks Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Subject-wise Performance</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mid-term</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Final</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assignment</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credits</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {marksData.map((subject, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-900">
                    {subject.subject}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {subject.midterm > 0 ? (
                      <span className={`font-medium ${getScoreColor(subject.midterm)}`}>{subject.midterm}</span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {subject.final > 0 ? (
                      <span className={`font-medium ${getScoreColor(subject.final)}`}>{subject.final}</span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {subject.assignment > 0 ? (
                      <span className={`font-medium ${getScoreColor(subject.assignment)}`}>{subject.assignment}</span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {subject.total > 0 ? (
                      <div className="flex items-center">
                        <div className="flex-1 mr-3">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className={`h-2 rounded-full ${
                                subject.total >= 90 ? 'bg-green-500' :
                                subject.total >= 80 ? 'bg-blue-500' :
                                subject.total >= 70 ? 'bg-yellow-500' :
                                subject.total >= 60 ? 'bg-orange-500' : 'bg-red-500'
                              }`}
                              style={{ width: `${subject.total}%` }}
                            ></div>
                          </div>
                        </div>
                        <span className={`text-sm font-medium ${getScoreColor(subject.total)}`}>{subject.total.toFixed(1)}</span>
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {subject.grade !== 'N/A' ? (
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getGradeColor(subject.grade)}`}>
                        {subject.grade}
                      </span>
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {subject.credits}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      subject.status === 'completed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {subject.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grade Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Grade Distribution</h2>
          <div className="space-y-3">
            {['A+', 'A', 'B+', 'B', 'C+', 'C'].map((grade) => {
              const count = completedSubjects.filter(s => s.grade === grade).length;
              const percentage = (count / completedSubjects.length) * 100;
              return (
                <div key={grade} className="flex items-center">
                  <div className="w-16 text-sm font-medium text-gray-700">{grade}</div>
                  <div className="flex-1 mx-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          grade === 'A+' || grade === 'A' ? 'bg-green-500' :
                          grade === 'B+' || grade === 'B' ? 'bg-blue-500' : 'bg-yellow-500'
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                  <div className="w-12 text-sm text-gray-600 text-right">{count}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-primary-900 mb-4">Performance Insights</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 text-sm font-bold">✓</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Strong Performance</p>
                <p className="text-sm text-gray-600">Excelling in Chemistry and Physical Education</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 text-sm font-bold">!</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Pending Final Exam</p>
                <p className="text-sm text-gray-600">Computer Science final exam yet to be completed</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-yellow-600 text-sm font-bold">→</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Room for Improvement</p>
                <p className="text-sm text-gray-600">Focus on English to boost overall GPA</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button className="flex items-center justify-center px-4 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Transcript
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            View Certificate
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-white border border-gray-300 text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Request Re-evaluation
          </button>
        </div>
      </div>
    </div>
  );
}
