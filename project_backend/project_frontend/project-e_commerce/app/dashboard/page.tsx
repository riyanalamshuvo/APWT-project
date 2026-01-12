'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/context/AuthContext';
import { getUserProfile } from '../../lib/services/authService';
import LoadingSpinner from '../../components/LoadingSpinner';

interface UserProfile {
  id: number;
  name: string;
  email: string;
  age?: number;
  role: string;
  status?: string;
}

export default function DashboardPage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, isAuthenticated, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!isAuthenticated) {
        router.push('/login');
        return;
      }

      try {
        // API Call #9 - Fetch authenticated user profile
        const data = await getUserProfile();
        setProfile(data);
      } catch (err: any) {
        const errorMessage = err.response?.data?.message || 'Failed to load profile';
        setError(errorMessage);
        
        if (err.response?.status === 401) {
          logout();
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, [isAuthenticated, router, logout]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <LoadingSpinner size="lg" message="Loading dashboard..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 max-w-md">
          <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Error</h2>
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold text-white mb-2">
            Dashboard
          </h1>
          <p className="text-blue-100">
            Welcome back, {user?.name || profile?.name}!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* User Profile Card */}
        {(profile || user) && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Your Profile
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">User ID</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {profile?.id || user?.id}
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Full Name</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {profile?.name || user?.name}
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Email</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {profile?.email || user?.email}
                </p>
              </div>

              {profile?.age && (
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Age</p>
                  <p className="text-lg font-semibold text-gray-900 dark:text-white">
                    {profile.age} years
                  </p>
                </div>
              )}

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Role</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  (profile?.role || user?.role) === 'admin'
                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                }`}>
                  {profile?.role || user?.role}
                </span>
              </div>

              {profile?.status && (
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Status</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                    profile.status === 'active'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {profile.status}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <a
            href="/shop"
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition text-center"
          >
            <div className="text-3xl mb-2">🛍️</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Browse Shop
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Explore our products
            </p>
          </a>

          <a
            href="/users"
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition text-center"
          >
            <div className="text-3xl mb-2">👥</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              View Users
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Manage user accounts
            </p>
          </a>

          <a
            href="/admins"
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition text-center"
          >
            <div className="text-3xl mb-2">🔐</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              View Admins
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Administrator management
            </p>
          </a>
        </div>

        {/* Logout Button */}
        <div className="text-center">
          <button
            onClick={logout}
            className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
