export type ProductCategory = "Coffee" | "Tea" | "Juice" | "Pastry";

export interface Product {
  id: string;
  name: string;
  subname: string;
  category: ProductCategory;
  price: number; // in USD or converted
  priceVnd: number; // in VND for Vietnamese mobile view
  image: string;
  status: "Available" | "Out of Stock";
  details: string; // "Hot / Double Shot", "12hr Steeped" etc.
}

export type OrderStatus = "New" | "Preparing" | "Delivered" | "Cancelled";
export type PaymentStatus = "PAID" | "UNPAID" | "REFUNDED";
export type OrderType = "Delivery" | "Pickup";

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  price: number; // in USD
  priceVnd: number; // in VND
  options?: string;
}

export interface Order {
  id: string; // "#BB-2094"
  customerName: string;
  customerPhone: string;
  customerAvatarText: string;
  items: OrderItem[];
  time: string; // e.g., "10:45 AM"
  timeAgo: string; // e.g., "4 mins ago"
  createdAt: string; // ISO date string
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  type: OrderType;
  totalPrice: number; // in USD
  totalPriceVnd: number; // in VND
  note?: string;
  address?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatarText: string;
  membership: "Diamond" | "Gold" | "Silver";
  points: number;
  lastPurchase: string;
}

export interface BloomRule {
  id: string;
  name: string;
  description: string;
  icon: string;
  points: string;
  color: string;
}

export interface ActiveBanner {
  id: string;
  tag: string;
  title: string;
  image: string;
}
