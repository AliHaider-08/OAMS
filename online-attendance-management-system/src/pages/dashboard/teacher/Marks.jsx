import { useState, useEffect } from 'react';

export default function Marks() {
  const [selectedClass, setSelectedClass] = useState('CS101');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [studentMarks, setStudentMarks] = useState({
    quiz: '',
    assignment: '',
    presentation: '',
    paper: ''
  });
  const [loading, setLoading] = useState(false);

  const classes = [
    { id: 'CS101', name: 'Computer Science 101', students: 45 },
    { id: 'DS201', name: 'Data Structures 201', students: 38 },
    { id: 'AL301', name: 'Algorithms 301', students: 32 },
    { id: 'WD401', name: 'Web Development 401', students: 41 },
  ];

  const students = [
    { id: 'STU001', name: 'Alice Johnson', rollNo: '2024001', email: 'alice@university.edu' },
    { id: 'STU002', name: 'Bob Smith', rollNo: '2024002', email: 'bob@university.edu' },
    { id: 'STU003', name: 'Carol White', rollNo: '2024003', email: 'carol@university.edu' },
    { id: 'STU004', name: 'David Brown', rollNo: '2024004', email: 'david@university.edu' },
    { id: 'STU005', name: 'Emma Davis', rollNo: '2024005', email: 'emma@university.edu' },
    { id: 'STU006', name: 'Frank Miller', rollNo: '2024006', email: 'frank@university.edu' },
    { id: 'STU007', name: 'Grace Wilson', rollNo: '2024007', email: 'grace@university.edu' },
    { id: 'STU008', name: 'Henry Moore', rollNo: '2024008', email: 'henry@university.edu' },
  ];

  const uploadedMarks = [
    { 
      id: 1, 
      class: 'CS101', 
      type: 'Paper Exam', 
      date: '2024-03-01', 
      students: 45, 
      average: 78.5,
      status: 'published'
    },
    { 
      id: 2, 
      class: 'DS201', 
      type: 'Quiz', 
      date: '2024-02-28', 
      students: 38, 
      average: 82.3,
      status: 'published'
    },
    { 
      id: 3, 
      class: 'AL301', 
      type: 'Assignment', 
      date: '2024-02-25', 
      students: 32, 
      average: 75.8,
      status: 'draft'
    },
  ];

  const handleStudentSelect = (studentId) => {
    setSelectedStudent(studentId);
    // Load existing marks for this student if any
    const savedMarks = localStorage.getItem(`marks_${selectedClass}_${studentId}`);
    if (savedMarks) {
      setStudentMarks(JSON.parse(savedMarks));
    } else {
      setStudentMarks({
        quiz: '',
        assignment: '',
        presentation: '',
        paper: ''
      });
    }
  };

  const handleMarkChange = (assessment, value) => {
    const maxMarks = {
      quiz: 5,
      assignment: 5,
      presentation: 5,
      paper: 20
    };

    const numValue = Math.max(0, Math.min(maxMarks[assessment], parseInt(value) || 0));
    setStudentMarks(prev => ({
      ...prev,
      [assessment]: numValue.toString()
    }));
  };

  const saveStudentMarks = () => {
    if (!selectedStudent) {
      alert('Please select a student first');
      return;
    }

    const student = students.find(s => s.id === selectedStudent);
    localStorage.setItem(`marks_${selectedClass}_${selectedStudent}`, JSON.stringify(studentMarks));
    alert(`Marks saved successfully for ${student.name}!`);
  };

  const getTotalContinuousMarks = () => {
    const quiz = parseInt(studentMarks.quiz) || 0;
    const assignment = parseInt(studentMarks.assignment) || 0;
    const presentation = parseInt(studentMarks.presentation) || 0;
    const paper = parseInt(studentMarks.paper) || 0;
    return quiz + assignment + presentation + paper;
  };

  const getGrade = (marks, maxMarks) => {
    const percentage = (marks / maxMarks) * 100;
    if (percentage >= 90) return 'A+';
    if (percentage >= 85) return 'A';
    if (percentage >= 80) return 'A-';
    if (percentage >= 75) return 'B+';
    if (percentage >= 70) return 'B';
    if (percentage >= 65) return 'B-';
    if (percentage >= 60) return 'C+';
    if (percentage >= 55) return 'C';
    return 'F';
  };

  const selectedStudentData = students.find(s => s.id === selectedStudent);
  const totalMarks = getTotalContinuousMarks();
  const overallGrade = totalMarks > 0 ? getGrade(totalMarks, 35) : '';

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-900">Marks Management</h1>
        <p className="text-gray-600">Upload and manage student assessment marks</p>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Class</label>
            <select
              value={selectedClass}
              onChange={(e) => {
                setSelectedClass(e.target.value);
                setSelectedStudent('');
                setStudentMarks({ quiz: '', assignment: '', presentation: '', paper: '' });
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              {classes.map(cls => (
                <option key={cls.id} value={cls.id}>{cls.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Student</label>
            <select
              value={selectedStudent}
              onChange={(e) => handleStudentSelect(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="">Select a student...</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name} ({student.rollNo})
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedStudent && selectedStudentData && (
          <div className="border-t border-gray-200 pt-6">
            <div className="bg-primary-50 border border-primary-200 rounded-lg p-4 mb-4">
              <h3 className="text-lg font-semibold text-primary-900 mb-2">Student Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Name:</span> {selectedStudentData.name}
                </div>
                <div>
                  <span className="font-medium text-gray-700">Roll No:</span> {selectedStudentData.rollNo}
                </div>
                <div>
                  <span className="font-medium text-gray-700">Email:</span> {selectedStudentData.email}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Continuous Assessment Marks */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Continuous Assessment Marks</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">Quiz (Max: 5)</label>
                    <input
                      type="number"
                      min="0"
                      max="5"
                      value={studentMarks.quiz}
                      onChange={(e) => handleMarkChange('quiz', e.target.value)}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="0"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">Assignment (Max: 5)</label>
                    <input
                      type="number"
                      min="0"
                      max="5"
                      value={studentMarks.assignment}
                      onChange={(e) => handleMarkChange('assignment', e.target.value)}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="0"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">Presentation (Max: 5)</label>
                    <input
                      type="number"
                      min="0"
                      max="5"
                      value={studentMarks.presentation}
                      onChange={(e) => handleMarkChange('presentation', e.target.value)}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="0"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">Paper (Max: 20)</label>
                    <input
                      type="number"
                      min="0"
                      max="20"
                      value={studentMarks.paper}
                      onChange={(e) => handleMarkChange('paper', e.target.value)}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="0"
                    />
                  </div>
                </div>
              </div>

              {/* Marks Summary */}
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">Marks Summary</h4>
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Quiz:</span>
                    <span className="text-sm text-gray-900">{studentMarks.quiz || 0}/5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Assignment:</span>
                    <span className="text-sm text-gray-900">{studentMarks.assignment || 0}/5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Presentation:</span>
                    <span className="text-sm text-gray-900">{studentMarks.presentation || 0}/5</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">Paper:</span>
                    <span className="text-sm text-gray-900">{studentMarks.paper || 0}/20</span>
                  </div>
                  <div className="border-t border-gray-300 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-gray-900">Total:</span>
                      <span className="text-sm font-bold text-gray-900">{totalMarks}/35</span>
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-sm font-medium text-gray-700">Grade:</span>
                      <span className={`text-sm font-bold px-2 py-1 rounded ${
                        overallGrade === 'A+' || overallGrade === 'A' ? 'bg-green-100 text-green-800' :
                        overallGrade === 'A-' || overallGrade === 'B+' || overallGrade === 'B' ? 'bg-blue-100 text-blue-800' :
                        overallGrade === 'B-' || overallGrade === 'C+' || overallGrade === 'C' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {overallGrade || 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
              <button
                onClick={saveStudentMarks}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                Save Marks
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Final Grade Calculation Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-primary-900 mb-4">Final Grade Calculation</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-blue-900 mb-2">Continuous Assessment (35%)</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Quiz:</span>
                <span>5 marks</span>
              </div>
              <div className="flex justify-between">
                <span>Assignment:</span>
                <span>5 marks</span>
              </div>
              <div className="flex justify-between">
                <span>Presentation:</span>
                <span>5 marks</span>
              </div>
              <div className="flex justify-between">
                <span>Paper:</span>
                <span>20 marks</span>
              </div>
              <div className="border-t border-blue-300 pt-1 mt-2">
                <div className="flex justify-between font-medium">
                  <span>Total:</span>
                  <span>35 marks</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-green-900 mb-2">Final Exams (65%)</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Mid Term Exam:</span>
                <span>100 marks</span>
              </div>
              <div className="flex justify-between">
                <span>Final Term Exam:</span>
                <span>100 marks</span>
              </div>
              <div className="border-t border-green-300 pt-1 mt-2">
                <div className="flex justify-between font-medium">
                  <span>Combined:</span>
                  <span>200 marks</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span>Weight:</span>
                  <span>65%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-purple-900 mb-2">Overall Total</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span>Continuous Assessment:</span>
                <span>35 marks</span>
              </div>
              <div className="flex justify-between">
                <span>Final Exams:</span>
                <span>65 marks</span>
              </div>
              <div className="border-t border-purple-300 pt-1 mt-2">
                <div className="flex justify-between font-bold text-lg">
                  <span>Total:</span>
                  <span>100 marks</span>
                </div>
              </div>
            </div>
          </div>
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
            Export Marks
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-accent-500 text-white rounded-lg hover:bg-accent-600 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
            </svg>
            Import Excel
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-white border border-gray-300 text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            Analytics
          </button>
          <button className="flex items-center justify-center px-4 py-3 bg-white border border-gray-300 text-primary-600 rounded-lg hover:bg-gray-50 transition-colors">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Email Students
          </button>
        </div>
      </div>
    </div>
  );
}
