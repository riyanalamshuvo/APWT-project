'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '../lib/context/AuthContext';

export default function Navbar() {
  const path = usePathname();
  const { user, isAuthenticated, logout } = useAuth();

  const publicLinks = [
    { href: '/', label: 'Home' },
    { href: '/shop', label: 'Shop' },
    { href: '/about', label: 'About' },
  ];

  const authLinks = isAuthenticated
    ? [
        { href: '/dashboard', label: 'Dashboard' },
        { href: '/users', label: 'Users' },
        { href: '/admins', label: 'Admins' },
      ]
    : [
        { href: '/login', label: 'Login' },
        { href: '/register', label: 'Register' },
      ];

  return (
    <nav className="bg-gray-900 shadow-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-xl font-bold text-white">
          E-Commerce Shop
        </div>

        <div className="flex items-center space-x-6">
          {publicLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-gray-300 hover:text-blue-400 transition font-medium ${
                path === link.href ? 'font-bold underline text-white' : ''
              }`}
            >
              {link.label}
            </Link>
          ))}

          {authLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-gray-300 hover:text-blue-400 transition font-medium ${
                path === link.href ? 'font-bold underline text-white' : ''
              }`}
            >
              {link.label}
            </Link>
          ))}

          {isAuthenticated && (
            <>
              <span className="text-gray-400 text-sm">
                Welcome, {user?.name}
              </span>
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

