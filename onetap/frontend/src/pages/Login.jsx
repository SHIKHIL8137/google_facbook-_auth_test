import React, { useEffect } from "react";
import { GoogleLogin, useGoogleOneTapLogin } from "@react-oauth/google";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import '../components/ComponentStyles.css';

const Login = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  
  // If user is already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const googleHandlers = {
    onSuccess: (credentialResponse) => {
      document.cookie = `client_token=${credentialResponse.credential}; path=/;`;
      axios
        .get(`http://localhost:5003/login`, { withCredentials: true })
        .then((res) => {
          console.log('Login success:', res.data);
          login(res.data.user);
          navigate('/dashboard');
        })
        .catch((error) => {
          console.error('Login error:', error);
        });
    },
    onError: () => {
      console.log("Login Failed");
    },
  };
  
  useGoogleOneTapLogin(googleHandlers);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Google One Tap Authentication
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            This implementation uses Google One Tap with @react-oauth/google
          </p>
        </div>
        <div className="mt-8 space-y-6">
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <GoogleLogin
                onSuccess={googleHandlers.onSuccess}
                onError={googleHandlers.onError}
                useOneTap={true}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          <div className="mt-6 bg-blue-50 p-4 rounded-md">
            <h3 className="text-sm font-medium text-blue-800">Implementation Details</h3>
            <p className="mt-1 text-sm text-blue-700">
              This application uses Google One Tap authentication with @react-oauth/google library. 
              User data is stored in a MySQL database with JWT tokens for session management.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;