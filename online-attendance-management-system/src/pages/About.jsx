export default function About() {
  const team = [
    { name: 'Admin', role: 'System Administrator', description: 'Manages users, subjects, and system settings.' },
    { name: 'Faculty', role: 'Teaching Staff', description: 'Marks attendance and updates student grades.' },
    { name: 'HOD', role: 'Head of Department', description: 'Oversees department performance and reports.' },
    { name: 'Student', role: 'Learner', description: 'Views attendance, marks, and academic progress.' },
  ];

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary-900">About OAMS</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          The Online Attendance Management System (OAMS) is designed to simplify attendance tracking and academic performance monitoring for educational institutions.
        </p>
      </section>

      <section className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold text-primary-900 mb-4">Our Mission</h2>
        <p className="text-gray-700 leading-relaxed">
          To provide a reliable, efficient, and user-friendly platform that automates attendance management and empowers students, faculty, and administrators with real-time insights into academic performance.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-primary-900 mb-6 text-center">Key Features</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:translate-y-1">
            <h3 className="font-semibold text-lg text-primary-800 mb-2">📊 Real-time Analytics</h3>
            <p className="text-gray-600">Get instant reports on attendance trends and academic performance.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:translate-y-1">
            <h3 className="font-semibold text-lg text-primary-800 mb-2">🔐 Role-based Access</h3>
            <p className="text-gray-600">Secure access tailored for students, faculty, HODs, and administrators.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:translate-y-1">
            <h3 className="font-semibold text-lg text-primary-800 mb-2">📱 Mobile Responsive</h3>
            <p className="text-gray-600">Access the system seamlessly from desktop, tablet, or mobile devices.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:translate-y-1">
            <h3 className="font-semibold text-lg text-primary-800 mb-2">📈 Performance Tracking</h3>
            <p className="text-gray-600">Monitor individual and group academic progress over time.</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-primary-900 mb-6 text-center">User Roles</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md border border-slate-200 text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                {member.name[0]}
              </div>
              <h3 className="font-semibold text-lg text-primary-900">{member.name}</h3>
              <p className="text-sm text-primary-600 mb-2">{member.role}</p>
              <p className="text-sm text-gray-600">{member.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-50 p-8 rounded-xl border border-primary-200">
        <h2 className="text-2xl font-bold text-primary-900 mb-4">Technology Stack</h2>
        <div className="flex flex-wrap gap-3">
          {['React', 'Vite', 'Tailwind CSS', 'React Router'].map((tech) => (
            <span key={tech} className="bg-white px-4 py-2 rounded-full text-sm font-medium text-primary-700 border border-primary-300">
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
