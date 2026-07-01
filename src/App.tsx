import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AdminProvider } from "./context/AdminProvider";
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./components/AdminDashboard";
import AdminOrders from "./components/AdminOrders";
import AdminMenu from "./components/AdminMenu";
import AdminCRM from "./components/AdminCRM";

export default function App() {
  return (
    <AdminProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AdminLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="menu" element={<AdminMenu />} />
            <Route path="crm" element={<AdminCRM />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AdminProvider>
  );
}
