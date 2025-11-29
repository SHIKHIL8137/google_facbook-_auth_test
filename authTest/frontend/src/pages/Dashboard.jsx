import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import '../components/ComponentStyles.css';

const Dashboard = () => {
  const { user, logout, fetchUser } = useAuth();

  // Fetch user data when component mounts (in case of fresh login)
  useEffect(() => {
    if (!user) {
      fetchUser();
    }
  }, [user, fetchUser]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900">Loading...</h2>
        </div>
      </div>
    );
  }

  // Determine which provider was used for login
  const isGoogleUser = !!user.googleId;
  const isFacebookUser = !!user.facebookId;
  const provider = isGoogleUser ? 'Google' : isFacebookUser ? 'Facebook' : 'Unknown';

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-xl font-bold text-indigo-600">Dashboard</h1>
              </div>
            </div>
            <div className="flex items-center">
              <button
                onClick={logout}
                className="ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="border-4 border-dashed border-gray-200 rounded-lg p-4">
            <div className="flex items-center space-x-4">
              {user.profilePicture && (
                <img 
                  src={user.profilePicture} 
                  alt={user.displayName} 
                  className="h-16 w-16 rounded-full user-profile-image"
                />
              )}
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Welcome, {user.displayName || user.firstName}!
                </h2>
                <p className="text-gray-600">{user.email}</p>
                <p className="text-gray-500 text-sm mt-1">Signed in with {provider}</p>
              </div>
            </div>
            
            <div className="mt-8">
              <h3 className="text-lg font-medium text-gray-900">User Information</h3>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {user.googleId && (
                  <div className="rounded-md bg-white px-4 py-5 shadow sm:p-6 user-info-card">
                    <dt className="text-sm font-medium text-gray-500">Google ID</dt>
                    <dd className="mt-1 text-sm text-gray-900">{user.googleId}</dd>
                  </div>
                )}
                {user.facebookId && (
                  <div className="rounded-md bg-white px-4 py-5 shadow sm:p-6 user-info-card">
                    <dt className="text-sm font-medium text-gray-500">Facebook ID</dt>
                    <dd className="mt-1 text-sm text-gray-900">{user.facebookId}</dd>
                  </div>
                )}
                <div className="rounded-md bg-white px-4 py-5 shadow sm:p-6 user-info-card">
                  <dt className="text-sm font-medium text-gray-500">First Name</dt>
                  <dd className="mt-1 text-sm text-gray-900">{user.firstName}</dd>
                </div>
                <div className="rounded-md bg-white px-4 py-5 shadow sm:p-6 user-info-card">
                  <dt className="text-sm font-medium text-gray-500">Last Name</dt>
                  <dd className="mt-1 text-sm text-gray-900">{user.lastName}</dd>
                </div>
                <div className="rounded-md bg-white px-4 py-5 shadow sm:p-6 user-info-card">
                  <dt className="text-sm font-medium text-gray-500">Display Name</dt>
                  <dd className="mt-1 text-sm text-gray-900">{user.displayName}</dd>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;