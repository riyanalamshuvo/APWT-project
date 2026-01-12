'use client';

import { useState, useEffect } from 'react';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { useRouter } from 'next/navigation';
import { register as registerUser } from '../../lib/services/authService';
import { registerSchema } from './schema';
import { z } from 'zod';
import { useAuth } from '../../lib/context/AuthContext';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { user } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      router.replace('/dashboard');
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setValidationErrors({});
    setLoading(true);

    try {
      // Frontend validation using Zod schema
      const validatedData = registerSchema.parse({
        name,
        email,
        password,
        age: age ? parseInt(age) : undefined,
        role,
      });

      // API call to register
      await registerUser(validatedData);
      alert('Registration successful! Please login.');
      router.push('/login');
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        const errors: Record<string, string> = {};
        err.issues.forEach((issue) => {
          if (issue.path[0]) {
            errors[issue.path[0] as string] = issue.message;
          }
        });
        setValidationErrors(errors);
      } else {
        let errorMessage = 'Registration failed. Please try again.';

        if (err.response?.data?.message) {
          errorMessage = err.response.data.message;
        } else if (err.message) {
          errorMessage = `Error: ${err.message}`;
        } else if (!err.response) {
          errorMessage = 'Cannot connect to server. Please ensure the backend is running.';
        }

        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
          Create Your Account
        </h1>

        {error && (
          <div className="bg-red-100 text-red-700 dark:bg-red-200 dark:text-red-800 px-4 py-2 rounded mb-4 text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <InputField
              label="Full Name"
              type="text"
              value={name}
              onChange={setName}
              placeholder="John Doe"
            />
            {validationErrors.name && (
              <p className="text-red-600 text-sm mt-1">{validationErrors.name}</p>
            )}
          </div>

          <div>
            <InputField
              label="Email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="you@example.com"
            />
            {validationErrors.email && (
              <p className="text-red-600 text-sm mt-1">{validationErrors.email}</p>
            )}
          </div>

          <div>
            <InputField
              label="Password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="Enter your password"
            />
            {validationErrors.password && (
              <p className="text-red-600 text-sm mt-1">{validationErrors.password}</p>
            )}
          </div>

          <div>
            <InputField
              label="Age (optional)"
              type="number"
              value={age}
              onChange={setAge}
              placeholder="18"
            />
            {validationErrors.age && (
              <p className="text-red-600 text-sm mt-1">{validationErrors.age}</p>
            )}
          </div>

          {/* Role Selector */}
          <div className="mb-4">
            <label className="block mb-2 text-gray-700 dark:text-gray-300 font-medium">
              Role:
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <Button
            text={loading ? 'Registering...' : 'Register'}
            type="submit"
            className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition"
            disabled={loading}
          />
        </form>

        <p className="mt-6 text-center text-gray-600 dark:text-gray-300">
          Already have an account?{' '}
          <a
            href="/login"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}
