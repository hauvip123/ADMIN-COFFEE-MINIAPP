import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useAdmin } from "../context/useAdmin";
import {
  LayoutDashboard,
  Receipt,
  Coffee,
  Users,
  Bell,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function AdminLayout() {
  const { incomingOrdersCount } = useAdmin();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const location = useLocation();
  const activeAdminTab = location.pathname;

  return (
    <div className="min-h-screen bg-background text-on-background font-sans flex flex-col selection:bg-secondary-container">
      {/* Main Content View Container */}
      <div className="flex-1 flex flex-col md:flex-row min-h-screen">
        {/* Sidebar Navigation (Widescreen) */}
        <aside
          className={`hidden md:flex flex-col ${isSidebarCollapsed ? "w-20" : "w-64"} bg-white border-r border-stone-200/30 h-screen sticky top-0 z-30 transition-all duration-300`}
        >
          <div
            className={`h-16 flex items-center border-b border-stone-200/30 ${isSidebarCollapsed ? "justify-center px-2" : "px-5"} overflow-hidden transition-all duration-300`}
          >
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-white flex-shrink-0">
                <Coffee className="w-5 h-5" />
              </div>
              {!isSidebarCollapsed && (
                <h2 className="font-bold text-base text-primary tracking-tight font-display whitespace-nowrap">
                  Brew & Bloom
                </h2>
              )}
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            <Link
              to="/dashboard"
              className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl transition-all duration-200 text-xs font-bold ${
                activeAdminTab === "/dashboard" || activeAdminTab === "/"
                  ? "bg-primary-container text-white active-tab-glow shadow-sm"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
              title="Tổng quan"
            >
              <LayoutDashboard className="w-4 h-4 flex-shrink-0" />
              {!isSidebarCollapsed && (
                <span className="font-display">Tổng quan</span>
              )}
            </Link>

            <Link
              to="/orders"
              className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center px-0" : "justify-between px-4"} py-3 rounded-xl transition-all duration-200 text-xs font-bold relative ${
                activeAdminTab === "/orders"
                  ? "bg-primary-container text-white active-tab-glow shadow-sm"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
              title="Quản lý đơn hàng"
            >
              <div className="flex items-center gap-3">
                <Receipt className="w-4 h-4 flex-shrink-0" />
                {!isSidebarCollapsed && (
                  <span className="font-display">Quản lý đơn hàng</span>
                )}
              </div>
              {!isSidebarCollapsed && incomingOrdersCount > 0 && (
                <span className="bg-error text-white text-[9px] px-1.5 py-0.5 rounded-full font-black animate-pulse">
                  {incomingOrdersCount}
                </span>
              )}
              {isSidebarCollapsed && incomingOrdersCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full animate-pulse"></span>
              )}
            </Link>

            <Link
              to="/menu"
              className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl transition-all duration-200 text-xs font-bold ${
                activeAdminTab === "/menu"
                  ? "bg-primary-container text-white active-tab-glow shadow-sm"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
              title="Quản lý thực đơn"
            >
              <Coffee className="w-4 h-4 flex-shrink-0" />
              {!isSidebarCollapsed && (
                <span className="font-display">Quản lý thực đơn</span>
              )}
            </Link>

            <Link
              to="/crm"
              className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center px-0" : "gap-3 px-4"} py-3 rounded-xl transition-all duration-200 text-xs font-bold ${
                activeAdminTab === "/crm"
                  ? "bg-primary-container text-white active-tab-glow shadow-sm"
                  : "text-on-surface-variant hover:bg-surface-container"
              }`}
              title="Chăm sóc khách hàng"
            >
              <Users className="w-4 h-4 flex-shrink-0" />
              {!isSidebarCollapsed && (
                <span className="font-display">Chăm sóc khách hàng</span>
              )}
            </Link>
          </nav>

          {/* Sidebar bottom manager profile */}
          <div className="p-4 border-t border-stone-200/30 mt-auto">
            <div
              className={`flex items-center ${isSidebarCollapsed ? "justify-center" : "gap-2.5"} p-2 bg-surface-container-low rounded-xl`}
            >
              <div className="w-9 h-9 rounded-full bg-primary-container overflow-hidden flex-shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1ZYVbnk-8-m8CH00u5hC96uQij1Qgt_mgxi-9hEXRuovw0TyDcEAqnHbJWCeVx6vN4jrTKT9PMJX61Em1JttU6ysGlPV1Fuu6KVsVZAnJspGcFd4c8r1NweGutjIIDxnu5KY5ut87E5WlF-sSNKHSxT2r9SZl5XifECNMxBHJf2ImZyVOjCZ5i7TQyohnxRa3PR4yNHg0OXvYDb_7TLgpgFXjs0n2q28yAx1yRzIECp9530UcxQeBF3Nxqog6vXJSIk86nxDf34KA"
                  alt="Alex Rivera Portrait"
                />
              </div>
              {!isSidebarCollapsed && (
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-on-surface truncate font-display">
                    Alex Rivera
                  </p>
                  <p className="text-[9px] text-on-surface-variant truncate">
                    Quản trị viên
                  </p>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main Admin Section with Top Header */}
        <main className="flex-1 flex flex-col min-w-0 bg-surface">
          {/* Header */}
          <header className="h-16 bg-white/80 backdrop-blur-md flex items-center justify-between px-6 border-b border-stone-200/30 sticky top-0 z-20">
            <div className="flex items-center gap-3.5">
              {/* Collapse/Expand Sidebar button */}
              <button
                onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                className="hidden md:flex p-1.5 rounded-lg hover:bg-surface-container text-on-surface-variant transition-colors border border-stone-200/20 bg-white shadow-sm cursor-pointer"
                title={isSidebarCollapsed ? "Mở rộng menu" : "Thu nhỏ menu"}
              >
                {isSidebarCollapsed ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>

              <div>
                <h2 className="text-base font-black text-primary font-display">
                  {activeAdminTab === "/dashboard" || activeAdminTab === "/"
                    ? "Tổng quan"
                    : activeAdminTab === "/orders"
                      ? "Đơn hàng"
                      : activeAdminTab === "/menu"
                        ? "Thực đơn"
                        : "Khách hàng & Thành viên"}
                </h2>
                <p className="text-[10px] text-on-surface-variant">
                  Bảng điều khiển cho{" "}
                  <span className="font-bold text-primary">
                    Chi nhánh Pasteur (TP.HCM)
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Search box placeholder */}
              <div className="relative hidden lg:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline w-3.5 h-3.5" />
                <input
                  type="text"
                  readOnly
                  placeholder="Tìm kiếm nhanh..."
                  className="bg-surface-container-low border-none rounded-full py-1.5 pl-9 pr-4 w-48 text-xs focus:ring-1 focus:ring-secondary transition-all outline-none"
                />
              </div>

              {/* Notification Bell */}
              <button className="w-9 h-9 flex items-center justify-center rounded-full bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors relative">
                <Bell className="w-4 h-4" />
                {incomingOrdersCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border border-background"></span>
                )}
              </button>
            </div>
          </header>

          {/* Dynamic Admin Sub-view Tab Container */}
          <section className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
            {/* Mobile Admin Nav bar alternative */}
            <div className="md:hidden flex gap-1 overflow-x-auto pb-2 border-b border-stone-200/30">
              {[
                { path: "/dashboard", label: "Tổng quan" },
                { path: "/orders", label: "Đơn hàng" },
                { path: "/menu", label: "Thực đơn" },
                { path: "/crm", label: "Khách hàng" },
              ].map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    activeAdminTab === path ||
                    (path === "/dashboard" && activeAdminTab === "/")
                      ? "bg-primary text-white"
                      : "bg-white text-on-surface-variant hover:bg-surface-container"
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>

            {/* Outlet for matched routes with transitions */}
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.15 }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </section>

          {/* Footer identity tag */}
          <footer className="bg-white/80 border-t border-stone-200/30 py-6 px-8 flex flex-col sm:flex-row justify-between items-center text-[10px] text-on-surface-variant gap-2 mt-auto">
            <div className="flex items-center gap-1">
              <span className="font-extrabold text-primary font-display text-xs">
                Brew & Bloom Admin
              </span>
              <span className="text-outline-variant">|</span>
              <span>
                © 2026 Gentle Energy Systems. Tất cả quyền được bảo lưu.
              </span>
            </div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary">
                Chính sách bảo mật
              </a>
              <a href="#" className="hover:text-primary">
                Trung tâm hỗ trợ
              </a>
              <a href="#" className="hover:text-primary">
                Tài liệu API
              </a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
