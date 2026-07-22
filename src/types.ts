export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  category: 'Men' | 'Women' | 'Kids' | 'Ethnic' | 'Western';
  sizes: string[];
  colors: { name: string; value: string }[];
  rating: number;
  reviews: Review[];
  isNew?: boolean;
  isBestSeller?: boolean;
  stock: number;
  tags?: string[];
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: { name: string; value: string };
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  shippingAddress: {
    fullName: string;
    addressLine: string;
    city: string;
    state: string;
    zipCode: string;
    phone: string;
  };
  paymentMethod: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered';
  orderDate: string;
}

export interface ProductFilter {
  category: string;
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  searchQuery: string;
  sortBy: 'featured' | 'price-low-high' | 'price-high-low' | 'rating';
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: {
    addressLine: string;
    city: string;
    state: string;
    zipCode: string;
  };
  walletBalance: number;
}
