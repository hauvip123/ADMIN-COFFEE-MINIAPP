import React, { useState } from "react";
import type {
  Product,
  Order,
  Customer,
  BloomRule,
  ActiveBanner,
  OrderStatus,
} from "../types";
import {
  INITIAL_PRODUCTS,
  INITIAL_ORDERS,
  INITIAL_CUSTOMERS,
  INITIAL_BLOOM_RULES,
  INITIAL_BANNERS,
} from "../data";
import { AdminContext } from "./useAdmin";

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Shared Central States
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [customers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [bloomRules, setBloomRules] =
    useState<BloomRule[]>(INITIAL_BLOOM_RULES);
  const [banners, setBanners] = useState<ActiveBanner[]>(INITIAL_BANNERS);

  // Stats
  const incomingOrdersCount = orders.filter((o) => o.status === "New").length;

  // Global Handlers
  const handleAddOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o)),
    );
  };

  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)),
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleUpdateBanner = (newBanner: {
    tag: string;
    title: string;
    image: string;
  }) => {
    setBanners([{ id: "banner-1", ...newBanner }]);
  };

  const handleUpdateRules = (updatedRules: BloomRule[]) => {
    setBloomRules(updatedRules);
  };

  return (
    <AdminContext.Provider
      value={{
        products,
        orders,
        customers,
        bloomRules,
        banners,
        incomingOrdersCount,
        handleAddOrder,
        handleUpdateOrderStatus,
        handleAddProduct,
        handleUpdateProduct,
        handleDeleteProduct,
        handleUpdateBanner,
        handleUpdateRules,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};
