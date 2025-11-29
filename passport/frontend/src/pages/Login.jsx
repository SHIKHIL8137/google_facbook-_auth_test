import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../components/ComponentStyles.css';

const Login = () => {
  const { login, user } = useAuth();
  const navigate = useNavigate();

  // If user is already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Google Authentication
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            This implementation uses Google OAuth with Passport.js
          </p>
        </div>
        <div className="mt-8 space-y-6">
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <button
                onClick={login}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <span className="absolute left-0 inset-y-0 flex items-center pl-3">
                  <svg className="h-5 w-5 text-indigo-500 group-hover:text-indigo-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M5.555 17.776l-1.555-1.274 7.04-8.606 1.555 1.274-7.04 8.606zm11.243-9.662c.31.33.31.858 0 1.188l-8.75 10.5a.75.75 0 01-1.145 0L.855 10.302a.75.75 0 010-1.188l1.555-1.274 7.04 8.606 7.04-8.606 1.555 1.274z" />
                  </svg>
                </span>
                Sign in with Google
              </button>
            </div>
          </div>
          <div className="mt-6 bg-blue-50 p-4 rounded-md">
            <h3 className="text-sm font-medium text-blue-800">Implementation Details</h3>
            <p className="mt-1 text-sm text-blue-700">
              This application uses Google OAuth 2.0 with Passport.js strategy for authentication. 
              User data is stored in a MySQL database with JWT tokens for session management.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;