'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import UserCard from '../../components/UserCard';
import LoadingSpinner from '../../components/LoadingSpinner';
import BackButton from '../../components/BackButton';
import { getAllUsers, getInactiveUsers, getOlderUsers, deleteUser, User } from '../../lib/services/userService';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | 'inactive' | 'older'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  // Fetch users based on filter (CSR - Client-Side Rendering with Axios)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError('');
        
        let data: User[];
        switch (filter) {
          case 'inactive':
            data = await getInactiveUsers(); // API Call #3
            break;
          case 'older':
            data = await getOlderUsers(); // API Call #4
            break;
          default:
            data = await getAllUsers(); // API Call #1
        }
        
        setUsers(data);
        setAllUsers(data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load users');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [filter]);

  // Filter users based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setUsers(allUsers);
    } else {
      const filtered = allUsers.filter(user =>
        user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.role?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setUsers(filtered);
    }
  }, [searchQuery, allUsers]);

  const handleViewDetails = (id: number) => {
    router.push(`/users/${id}`);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      await deleteUser(id);
      setUsers(users.filter(u => u.id !== id));
      alert('User deleted successfully');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete user');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
        <div className="container mx-auto px-6">
          <LoadingSpinner size="lg" message="Loading users..." />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Page Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm py-8">
        <div className="max-w-7xl mx-auto px-6">
          <BackButton />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 mt-4">
            User Management
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            View and manage all users in the system
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Search Users
          </h2>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, or role..."
              className="w-full px-4 py-3 pl-10 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
            />
            <svg
              className="absolute left-3 top-3.5 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="mb-8">;
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Filter Users
          </h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:border-blue-600'
              }`}
            >
              All Users
            </button>
            <button
              onClick={() => setFilter('inactive')}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                filter === 'inactive'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:border-blue-600'
              }`}
            >
              Inactive Users
            </button>
            <button
              onClick={() => setFilter('older')}
              className={`px-6 py-2 rounded-lg font-medium transition ${
                filter === 'older'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:border-blue-600'
              }`}
            >
              Users 40+
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        {/* Users Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <UserCard
              key={user.id}
              {...user}
              onViewDetails={handleViewDetails}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {/* No Users Message */}
        {users.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No users found.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
