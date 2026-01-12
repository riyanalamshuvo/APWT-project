// Mock product service for demonstration
// In a real app, this would connect to your backend

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  stock: number;
}

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/300x300?text=Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    stock: 50,
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 199.99,
    category: 'Electronics',
    image: 'https://via.placeholder.com/300x300?text=Smart+Watch',
    description: 'Feature-rich smartwatch with health tracking',
    stock: 30,
  },
  {
    id: 3,
    name: 'Running Shoes',
    price: 89.99,
    category: 'Fashion',
    image: 'https://via.placeholder.com/300x300?text=Running+Shoes',
    description: 'Comfortable running shoes for everyday use',
    stock: 100,
  },
  {
    id: 4,
    name: 'Laptop Backpack',
    price: 49.99,
    category: 'Accessories',
    image: 'https://via.placeholder.com/300x300?text=Backpack',
    description: 'Durable backpack with laptop compartment',
    stock: 75,
  },
  {
    id: 5,
    name: 'Coffee Maker',
    price: 129.99,
    category: 'Home',
    image: 'https://via.placeholder.com/300x300?text=Coffee+Maker',
    description: 'Automatic coffee maker with timer',
    stock: 20,
  },
  {
    id: 6,
    name: 'Yoga Mat',
    price: 29.99,
    category: 'Sports',
    image: 'https://via.placeholder.com/300x300?text=Yoga+Mat',
    description: 'Non-slip yoga mat for all levels',
    stock: 60,
  },
];

// 10. Fetch all products (SSR/CSR)
export const getAllProducts = async (): Promise<Product[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockProducts;
};

// Fetch single product by ID
export const getProductById = async (id: number): Promise<Product | undefined> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return mockProducts.find(p => p.id === id);
};

// Fetch products by category
export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  await new Promise(resolve => setTimeout(resolve, 400));
  return mockProducts.filter(p => p.category === category);
};

// Get all categories
export const getCategories = (): string[] => {
  return Array.from(new Set(mockProducts.map(p => p.category)));
};
