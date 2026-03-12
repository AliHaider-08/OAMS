import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function SignIn() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if there's a message from home page redirect
    if (location.state?.showMessage) {
      setMessage('Please sign in to access the dashboard. After your first login, you can access dashboards directly from the home page.');
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      // Mark user as having visited (for future direct access)
      localStorage.setItem('oams_has_visited', 'true');
      
      // Check if user exists in localStorage (demo authentication)
      const storedUser = localStorage.getItem('oams_user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        if (user.email === formData.email) {
          alert(`Sign in successful! Welcome ${user.firstName || user.name}!`);
          
          // Redirect based on user role or intended path from state
          const intendedPath = location.state?.intendedPath;
          if (intendedPath) {
            navigate(intendedPath);
          } else {
            switch (user.role) {
              case 'faculty':
                navigate('/teacher');
                break;
              case 'student':
                navigate('/student');
                break;
              case 'admin':
                navigate('/admin');
                break;
              case 'hod':
                navigate('/hod');
                break;
              default:
                navigate('/student');
            }
          }
        } else {
          alert('Invalid email or password');
        }
      } else {
        // For demo purposes, allow any login with specific email patterns
        let role = 'student';
        let redirectPath = '/student';
        
        if (formData.email.includes('teacher') || formData.email.includes('faculty')) {
          role = 'faculty';
          redirectPath = '/teacher';
          alert('Sign in successful! Redirecting to teacher dashboard...');
        } else if (formData.email.includes('admin')) {
          role = 'admin';
          redirectPath = '/admin';
          alert('Sign in successful! Redirecting to admin dashboard...');
        } else if (formData.email.includes('hod')) {
          role = 'hod';
          redirectPath = '/hod';
          alert('Sign in successful! Redirecting to HOD dashboard...');
        } else {
          alert('Sign in successful! Redirecting to student dashboard...');
        }
        
        // Store user data for session
        const userData = {
          email: formData.email,
          role: role,
          name: formData.email.split('@')[0],
          firstName: formData.email.split('@')[0],
        };
        localStorage.setItem('oams_user', JSON.stringify(userData));
        
        // Redirect to intended path or default
        const intendedPath = location.state?.intendedPath;
        navigate(intendedPath || redirectPath);
      }
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="min-full-screen bg-black text-white flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Sign in to OAMS</h2>
          <p className="mt-2 text-sm text-gray-300">
            Or{' '}
            <Link to="/signup" className="underline text-gray-200 hover:text-white">
              create a new account
            </Link>
          </p>
        </div>
        
        {message && (
          <div className="bg-blue-600/20 border border-blue-500/50 rounded-lg p-4">
            <p className="text-sm text-blue-200">{message}</p>
          </div>
        )}
        
        <form className="mt-6 space-y-6 bg-gray-900/85 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-gray-800" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-1">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 bg-gray-800 text-white border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors placeholder-gray-400 ${
                  errors.email ? 'border-red-500' : 'border-gray-700'
                }`}
                placeholder="your.email@example.com"
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full px-4 pr-12 py-2 bg-gray-800 text-white border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors ${
                    errors.password ? 'border-red-500' : 'border-gray-700'
                  }`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(s => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-gray-300 hover:text-gray-100 focus:outline-none"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M13.875 12.53a3.5 3.5 0 01-4.405-4.405l4.405 4.405z" />
                      <path fillRule="evenodd" d="M10 4c-4 0-7.333 3-8.667 6 .572 1.222 1.46 2.33 2.604 3.264l1.292-1.292A5 5 0 0110 6a4.98 4.98 0 013.01 1.021L14.6 5.43A9.971 9.971 0 0010 4z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M2.94 6.94A10.02 10.02 0 0010 4c4 0 7.333 3 8.667 6-.572 1.222-1.46 2.33-2.604 3.264l-1.292-1.292A5 5 0 0110 14a4.98 4.98 0 01-3.01-1.021L5.4 14.57A9.971 9.971 0 0010 16c-4 0-7.333-3-8.667-6 .572-1.222 1.46-2.33 2.604-3.264L2.94 6.94z" />
                    </svg>
                  )}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember"
                  name="remember"
                  type="checkbox"
                  checked={formData.remember}
                  onChange={handleChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-600 rounded bg-gray-800"
                />
                <label htmlFor="remember" className="ml-2 block text-sm text-gray-300">
                  Remember me
                </label>
              </div>
              <div className="text-sm">
                <a href="#" className="font-medium text-gray-300 hover:text-white">
                  Forgot password?
                </a>
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              Sign in
            </button>
          </div>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors"
              >
                <span className="sr-only">Sign in with Google</span>
                Google
              </button>

              <button
                type="button"
                className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 transition-colors"
              >
                <span className="sr-only">Sign in with Microsoft</span>
                Microsoft
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );

}
