import { TrendingUp, ShoppingBag, Users, Filter, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAdmin } from "../context/useAdmin";

export default function AdminDashboard() {
  const { orders } = useAdmin();
  const navigate = useNavigate();

  const onNavigateToTab = (tab: string) => {
    if (tab === "Orders") navigate("/orders");
    if (tab === "Menu Management") navigate("/menu");
  };
  // Compute dynamic stats based on current order list in VND
  const baseRevenueVnd = 12845000; // 12.845.000 ₫
  const newRevenueVnd = orders
    .filter(
      (o) =>
        o.status !== "Cancelled" &&
        o.paymentStatus === "PAID" &&
        o.createdAt.startsWith(new Date().toISOString().substring(0, 10)),
    )
    .reduce((sum, o) => sum + (o.totalPriceVnd || o.totalPrice * 10000), 0);

  const totalRevenueVnd = baseRevenueVnd + newRevenueVnd;
  const baseOrdersCount = 142;
  const totalOrdersCount = baseOrdersCount + orders.length;

  // Active customers avatar images
  const activeCustomersAvatars = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuB7Ap3lTppXl2zxgmuBst5IoSpt74hu8AVCHGU7Im5krsvy8mKA6hrgzWlNJfeKaZAFe9hOQ3-r4zFDyv_0AqnjUOhyFXr2NnnefDLvI3Pw1OoixOe_XG4g4YG3bjk6yh9cPQs4maUH1Gm5MSWiL_9GlsIXxp4ECUlprhZ-CtN5LRCoh83VBqm2u74oI6pAKdAjJdKNpdQYp61cbdbkrAnETUK-FeJVrVe0fYYLo4oU5PZjTuo4RTW25S3dNLEm41napZOajluo1WrW",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAHnahv3QzEWxn-A-CmL7sRWRVmakekQh7oqpt1Ce3U2x2CsBsGs2v6-vLJkAtLWy2MVCRyM5Y5qjpoxMyPEj11EqSd896dDijdNtip6H-6BrG3Ui0JFvN7zGB7oWJMpbtHrY8fUl0NAmNHM7SvKkFj5pQvPM7PCtYtw4nN9bBvv4do0WdSwhxLBWckXFbeA7EhxKSiUlHvZwNtHYiQqF8IO4R0H2muxJO93Uoavrw42SpjE6QV_Cx9acePcd44YsOczdIdtGUWwcXc",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCNE_MB0flcdI-9m1po-XDcMw4p7PaRIErpZJkwLavb-vWHOyVPG8HxGVovFaPc1lAbo1D8cUMadOkMJw5r4O72rrAoDTC_BgVK3naK1wOIqT6FoMwnCsZ6bXgxpNcPJ0s1nvjA5VB3eU0yFVxsrLNkkRsxT2YY2i-OKrCKECcM72bmd6Zt1vurmdtXBimMrbrAOD5MedgVyx6eLxPD7iKIKvN35VpsqoCZpdqzquKJ_XkrybsKQyNQE9CVjWNOYo3m4p1OmPWh1XhA",
  ];

  return (
    <div className="space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Doanh thu hôm nay */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_8px_30px_rgba(93,64,55,0.06)] border border-stone-200/30 hover:-translate-y-1 transition-all duration-300 group">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-display">
                Doanh Thu Hôm Nay
              </p>
              <h3 className="text-2xl font-black text-primary mt-1 font-display">
                {totalRevenueVnd.toLocaleString("vi-VN")} ₫
              </h3>
            </div>
            <div className="bg-secondary-container text-on-secondary-container px-2.5 py-1 rounded-lg flex items-center gap-1 font-semibold text-xs active-pill">
              <TrendingUp className="w-3.5 h-3.5" />
              +12%
            </div>
          </div>

          {/* Growth Chart Placeholder (SVG visual representation) */}
          <div className="h-16 w-full relative mt-4 overflow-hidden rounded-lg flex items-end justify-between px-2 pb-2">
            <div className="w-2 bg-primary/20 h-4 rounded-full"></div>
            <div className="w-2 bg-primary/20 h-8 rounded-full"></div>
            <div className="w-2 bg-primary/20 h-6 rounded-full"></div>
            <div className="w-2 bg-primary/20 h-10 rounded-full"></div>
            <div className="w-2 bg-primary/40 h-7 rounded-full"></div>
            <div className="w-2 bg-primary/60 h-12 rounded-full"></div>
            <div className="w-2 bg-primary h-14 rounded-full"></div>
          </div>
        </div>

        {/* Tổng đơn hàng */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_8px_30px_rgba(93,64,55,0.06)] border border-stone-200/30 border-l-4 border-secondary hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-center mb-4">
            <div className="p-2.5 bg-secondary/10 rounded-xl text-secondary">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold text-on-surface-variant font-display bg-surface-container px-2 py-0.5 rounded-full">
              24h qua
            </span>
          </div>
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-display">
            Tổng Đơn Hàng
          </p>
          <h3 className="text-2xl font-black text-primary mt-1 font-display">
            {totalOrdersCount}
          </h3>
          <p className="text-[11px] text-secondary mt-2 font-semibold">
            Cao hơn 8.2% so với hôm qua
          </p>
        </div>

        {/* Khách hàng hoạt động */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_8px_30px_rgba(93,64,55,0.06)] border border-stone-200/30 border-l-4 border-primary hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-center mb-4">
            <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold text-on-surface-variant font-display bg-surface-container px-2 py-0.5 rounded-full">
              Trực tuyến
            </span>
          </div>
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider font-display">
            Khách Hoạt Động
          </p>
          <h3 className="text-2xl font-black text-primary mt-1 font-display">
            48
          </h3>

          <div className="flex -space-x-2 mt-4 overflow-hidden items-center">
            {activeCustomersAvatars.map((url, index) => (
              <img
                key={index}
                className="inline-block h-8 w-8 rounded-full ring-2 ring-surface object-cover"
                src={url}
                alt="Active Customer"
              />
            ))}
            <div className="flex items-center justify-center h-8 w-8 rounded-full bg-surface-variant ring-2 ring-surface text-[10px] font-bold text-on-surface-variant">
              +45
            </div>
          </div>
        </div>
      </div>

      {/* Đơn hàng gần đây */}
      <div className="bg-surface-container-lowest rounded-2xl shadow-[0_8px_30px_rgba(93,64,55,0.06)] border border-stone-200/30 overflow-hidden">
        <div className="p-6 border-b border-surface-container/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-black text-on-surface font-display">
              Đơn Hàng Gần Đây
            </h3>
            <p className="text-xs text-on-surface-variant">
              Cập nhật trực tiếp từ quầy pha chế
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onNavigateToTab("Orders")}
              className="bg-surface-container-high hover:bg-surface-variant text-on-surface-variant px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors"
            >
              <Filter className="w-3.5 h-3.5" />
              Bộ lọc
            </button>
            <button
              onClick={() => onNavigateToTab("Orders")}
              className="bg-primary text-on-primary hover:opacity-95 active:scale-95 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all font-display"
            >
              Xem tất cả
            </button>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container/30 border-b border-surface-container/50">
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                  Mã đơn
                </th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                  Khách hàng
                </th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                  Loại hình
                </th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right">
                  Tổng tiền
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {orders.slice(0, 5).map((o) => (
                <tr
                  key={o.id}
                  onClick={() => onNavigateToTab("Orders")}
                  className="hover:bg-surface-container-low/40 transition-colors cursor-pointer group"
                >
                  <td className="px-6 py-4 text-xs font-bold text-primary">
                    {o.id}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-secondary-container/40 text-on-secondary-container flex items-center justify-center font-bold text-xs">
                        {o.customerAvatarText}
                      </div>
                      <span className="text-xs font-semibold text-on-surface">
                        {o.customerName}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-on-surface-variant">
                    {o.type === "Delivery" ? "Giao hàng" : "Mang đi"}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight ${
                        o.status === "Delivered"
                          ? "bg-secondary-container text-on-secondary-container"
                          : o.status === "Preparing"
                            ? "bg-primary-container/20 text-primary-container"
                            : o.status === "Cancelled"
                              ? "bg-error-container text-on-error-container"
                              : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {o.status === "New"
                        ? "MỚI"
                        : o.status === "Delivered"
                          ? "Hoàn thành"
                          : o.status === "Preparing"
                            ? "Đang pha chế"
                            : o.status === "Cancelled"
                              ? "Đã hủy"
                              : o.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-primary text-sm">
                    {(o.totalPriceVnd || o.totalPrice * 10000).toLocaleString(
                      "vi-VN",
                    )}{" "}
                    ₫
                  </td>
                </tr>
              ))}

              {/* Mockup Rows to fill table as in screenshot if needed */}
              <tr
                className="hover:bg-surface-container-low/40 transition-colors cursor-pointer"
                onClick={() => onNavigateToTab("Orders")}
              >
                <td className="px-6 py-4 text-xs font-bold text-primary">
                  #BB-8241
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-secondary-container/40 text-on-secondary-container flex items-center justify-center font-bold text-xs">
                      SM
                    </div>
                    <span className="text-xs font-semibold text-on-surface">
                      Sophia Martinez
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs font-medium text-on-surface-variant">
                  Mang đi
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-fixed-variant text-[10px] font-bold uppercase tracking-tight">
                    Hoàn thành
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-bold text-primary text-sm">
                  184.000 ₫
                </td>
              </tr>
              <tr
                className="hover:bg-surface-container-low/40 transition-colors cursor-pointer"
                onClick={() => onNavigateToTab("Orders")}
              >
                <td className="px-6 py-4 text-xs font-bold text-primary">
                  #BB-8242
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-primary-container/20 text-primary flex items-center justify-center font-bold text-xs">
                      JH
                    </div>
                    <span className="text-xs font-semibold text-on-surface">
                      James Harrison
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs font-medium text-on-surface-variant">
                  Giao hàng
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full bg-surface-variant text-on-surface-variant text-[10px] font-bold uppercase tracking-tight flex items-center w-fit gap-1">
                    <span className="w-1.5 h-1.5 bg-on-surface-variant rounded-full animate-pulse"></span>
                    Đang pha chế
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-bold text-primary text-sm">
                  125.000 ₫
                </td>
              </tr>
              <tr
                className="hover:bg-surface-container-low/40 transition-colors cursor-pointer"
                onClick={() => onNavigateToTab("Orders")}
              >
                <td className="px-6 py-4 text-xs font-bold text-primary">
                  #BB-8243
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-error-container/30 text-error flex items-center justify-center font-bold text-xs">
                      LC
                    </div>
                    <span className="text-xs font-semibold text-on-surface">
                      Liam Chen
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs font-medium text-on-surface-variant">
                  Giao hàng
                </td>
                <td className="px-6 py-4">
                  <span className="px-2.5 py-1 rounded-full bg-error-container text-on-error-container text-[10px] font-bold uppercase tracking-tight">
                    Đang chờ
                  </span>
                </td>
                <td className="px-6 py-4 text-right font-bold text-primary text-sm">
                  240.000 ₫
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bento Extra: Món bán chạy nhất & Khung giờ cao điểm */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Sellers */}
        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_8px_30px_rgba(93,64,55,0.06)] border border-stone-200/30">
          <h4 className="text-base font-black text-on-surface font-display mb-4">
            Món Bán Chạy Nhất
          </h4>

          <div className="space-y-4">
            {/* Seller 1 */}
            <div
              className="flex items-center justify-between group cursor-pointer"
              onClick={() => onNavigateToTab("Menu Management")}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD79rZ4TZJLBTJdt4ZAwYsws3uRwXKDjMZMM5mGzWVf3j0340Z-9ojNQfDcVn_V0G7Uf3MO7dsBXDSHSO6j1rzkpYq3-3yGZz1VEY3laX5UjEsmWscI2gKxNVZmO63jwWdQIbGWBLRe-gp9NTnvP7CChkCkIwhCqLSSjVQQ4sBM4vrfZLlqTiFnvBM9MDalLI-cPBBlr8j_WqIVL16ije_tF8Pb7lXHrKag1Y1Bz5dMaA3OiSv69HJcaJHlSVeM512TvVQOtKS1AhZh"
                    alt="Iced Salted Caramel Latte"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface font-display">
                    Iced Salted Caramel Latte
                  </p>
                  <p className="text-[10px] text-on-surface-variant">
                    42 ly đã bán
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-primary">65.000 ₫</span>
            </div>

            {/* Seller 2 */}
            <div
              className="flex items-center justify-between group cursor-pointer"
              onClick={() => onNavigateToTab("Menu Management")}
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center overflow-hidden">
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdqVeR43fXSFMBatKu6s7T2o_wSik9D1vFbi2cx4wHxX_mzbpRjzOg3W8vMik1Yc5kqAJbIJjlgguQ5k-E6r_5PjRoZa1aq_FaViLZzw8gSD-Z6MDcLlQMm-2zptAzXLpPAOpjdE7ANRtIBQvjTd0uUPj5BUcqF0bx65nn-sXdwLjKxa2K3GvN0JGgUvSzK6-MqwAKpuZ-7WRHxgzaUcdJxmQ3Yu3o04JoGGoA5mJ8gtyQHao6oO_Qa1a9Xek7397JLKS1J4hbNpjO"
                    alt="Classic Oat Milk Latte"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold text-on-surface font-display">
                    Classic Oat Milk Latte
                  </p>
                  <p className="text-[10px] text-on-surface-variant">
                    38 ly đã bán
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-primary">55.000 ₫</span>
            </div>
          </div>
        </div>

        {/* Khung giờ cao điểm */}
        <div className="bg-primary p-6 rounded-2xl shadow-[0_8px_30px_rgba(93,64,55,0.06)] text-on-primary flex flex-col justify-between overflow-hidden relative">
          <div className="absolute top-2 right-2 opacity-10">
            <Sparkles className="w-24 h-24 text-white" />
          </div>

          <div>
            <h4 className="text-lg font-black font-display text-white">
              Khung Giờ Cao Điểm
            </h4>
            <p className="text-xs text-on-primary/70 mt-1 font-sans">
              Lượng đơn hàng dự kiến sẽ tăng
            </p>
          </div>

          <div className="mt-6">
            <div className="flex items-end gap-2 h-24 mb-3">
              <div className="flex-1 bg-on-primary/20 h-1/2 rounded-t-lg"></div>
              <div className="flex-1 bg-on-primary/20 h-2/3 rounded-t-lg"></div>
              <div className="flex-1 bg-on-primary/20 h-1/3 rounded-t-lg"></div>
              <div className="flex-1 bg-on-primary/60 h-4/5 rounded-t-lg"></div>
              <div className="flex-1 bg-white h-full rounded-t-lg shadow-xl relative group">
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-secondary text-white text-[9px] font-bold px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  Cao điểm
                </div>
              </div>
              <div className="flex-1 bg-on-primary/60 h-4/5 rounded-t-lg"></div>
              <div className="flex-1 bg-on-primary/20 h-1/2 rounded-t-lg"></div>
            </div>
            <div className="flex justify-between text-[10px] font-semibold uppercase tracking-tighter opacity-80 font-display">
              <span>08:00</span>
              <span>10:00 (Hiện tại)</span>
              <span>12:00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
