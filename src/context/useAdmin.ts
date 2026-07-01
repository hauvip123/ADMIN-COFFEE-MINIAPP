import { createContext, useContext } from "react";
import type {
  Product,
  Order,
  Customer,
  BloomRule,
  ActiveBanner,
  OrderStatus,
} from "../types";

export interface AdminContextType {
  products: Product[];
  orders: Order[];
  customers: Customer[];
  bloomRules: BloomRule[];
  banners: ActiveBanner[];
  incomingOrdersCount: number;
  handleAddOrder: (newOrder: Order) => void;
  handleUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  handleAddProduct: (newProduct: Product) => void;
  handleUpdateProduct: (updatedProduct: Product) => void;
  handleDeleteProduct: (productId: string) => void;
  handleUpdateBanner: (newBanner: {
    tag: string;
    title: string;
    image: string;
  }) => void;
  handleUpdateRules: (updatedRules: BloomRule[]) => void;
}

export const AdminContext = createContext<AdminContextType | undefined>(
  undefined,
);

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
};
