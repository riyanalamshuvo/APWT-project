import { notFound } from 'next/navigation';
import api from '../../../lib/api';
import BackButton from '../../../components/BackButton';

type Props = {
  params: Promise<{ id: string }>;
};

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  age?: number;
  createdAt?: string;
}

// SSR - Server-Side Rendering with data fetching (API Call #2)
export default async function UserDetails({ params }: Props) {
  const { id } = await params;
  
  let user: User | null = null;
  let error = '';

  try {
    // Fetch user data on the server side using Axios
    const response = await api.get(`/users/${id}`);
    user = response.data;
  } catch (err: any) {
    console.error('Error fetching user:', err);
    if (err.response?.status === 404) {
      notFound();
    }
    error = err.response?.data?.message || 'Failed to load user details';
  }

  if (error && !user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Error</h2>
            <p className="text-red-600 dark:text-red-400">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      {/* Page Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm py-8 mb-8">
        <div className="max-w-4xl mx-auto px-6">
          <BackButton />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 mt-4">
            User Details
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Viewing detailed information for user #{user.id}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6">
        {/* User Information Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-8">
            <h2 className="text-3xl font-bold text-white mb-2">{user.name}</h2>
            <p className="text-blue-100">{user.email}</p>
          </div>

          <div className="p-6 space-y-6">
            {/* Status and Role */}
            <div className="flex gap-4">
              <div className="flex-1 bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Role</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  user.role === 'admin' 
                    ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                }`}>
                  {user.role}
                </span>
              </div>

              <div className="flex-1 bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Status</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  user.status === 'active'
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : user.status === 'inactive'
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}>
                  {user.status}
                </span>
              </div>
            </div>

            {/* Additional Information */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Additional Information
              </h3>
              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <dt className="text-sm font-medium text-gray-600 dark:text-gray-400">User ID</dt>
                  <dd className="text-lg text-gray-900 dark:text-white">{user.id}</dd>
                </div>
                {user.age && (
                  <div>
                    <dt className="text-sm font-medium text-gray-600 dark:text-gray-400">Age</dt>
                    <dd className="text-lg text-gray-900 dark:text-white">{user.age} years</dd>
                  </div>
                )}
                <div>
                  <dt className="text-sm font-medium text-gray-600 dark:text-gray-400">Email Address</dt>
                  <dd className="text-lg text-gray-900 dark:text-white">{user.email}</dd>
                </div>
                {user.createdAt && (
                  <div>
                    <dt className="text-sm font-medium text-gray-600 dark:text-gray-400">Member Since</dt>
                    <dd className="text-lg text-gray-900 dark:text-white">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Actions */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6 flex gap-4">
              <a
                href="/users"
                className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition font-medium"
              >
                Back to Users
              </a>
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition font-medium">
                Edit User
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

