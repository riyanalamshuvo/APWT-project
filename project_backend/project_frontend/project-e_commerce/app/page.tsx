'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Hero Section */}
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            E-Commerce Shop
          </h1>
          <nav className="space-x-4">
            <Link
              href="/login"
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
            >
              Register
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Hero */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-5xl font-extrabold mb-4 text-gray-900 dark:text-white">
          Discover the Best Deals
        </h2>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-xl">
          Explore a wide range of products with amazing discounts and fast delivery. Your favorite online shopping experience starts here.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/shop"
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium"
          >
            Start Shopping
          </Link>
          <Link
            href="/dashboard"
            className="px-6 py-3 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 dark:hover:bg-gray-700 transition font-medium"
          >
            Dashboard
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black shadow-md py-6 mt-auto text-center text-xl font-bold text-white">
        &copy; {new Date().getFullYear()} E-Commerce Shop. All rights reserved.
      </footer>
    </div>
  );
}
