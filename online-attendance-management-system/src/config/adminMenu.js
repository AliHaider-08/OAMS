const adminMenu = [
  { name: 'Dashboard', path: '/admin', icon: 'dashboard' },
  { name: 'Teachers', path: '/admin/teachers', icon: 'teachers' },
  { name: 'Students', path: '/admin/students', icon: 'students' },
  { name: 'Classes', path: '/admin/classes', icon: 'classes' },
  { name: 'Assign Teacher', path: '/admin?action=assign-teacher', icon: 'assign' },
  { name: 'Fees', path: '/admin/fees', icon: 'fees' },
  { name: 'Reports', path: '/admin/reports', icon: 'reports' },
  { name: 'Settings', path: '/admin/settings', icon: 'settings' },
  { name: 'Logout', path: '/signin', icon: 'logout', isLogout: true }
];

export default adminMenu;
