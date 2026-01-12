import { notFound } from 'next/navigation';
import { getProductById } from '../../../lib/services/productService';
import BackButton from '../../../components/BackButton';

type Props = {
  params: Promise<{ id: string }>;
};

// SSR - Server-Side Rendering for Product Details (API Call #10)
export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = await getProductById(parseInt(id));

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <BackButton />
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="bg-gray-200 rounded-lg overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Product Details */}
            <div>
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-sm font-semibold mb-4">
                {product.category}
              </span>
              
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {product.name}
              </h1>
              
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-6">
                {product.description}
              </p>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600 dark:text-gray-400">Price:</span>
                  <span className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-600 dark:text-gray-400">Stock:</span>
                  <span className={`font-semibold ${
                    product.stock > 0 
                      ? 'text-green-600 dark:text-green-400' 
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <button
                  disabled={product.stock === 0}
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition ${
                    product.stock > 0
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
                
                <a
                  href="/shop"
                  className="block w-full py-4 border-2 border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg font-semibold text-lg text-center hover:bg-blue-50 dark:hover:bg-gray-700 transition"
                >
                  Back to Shop
                </a>
              </div>

              {/* Additional Info */}
              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Product Information
                </h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-400">
                  <li>✓ Free shipping on orders over $100</li>
                  <li>✓ 30-day return policy</li>
                  <li>✓ Secure payment</li>
                  <li>✓ 24/7 customer support</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
