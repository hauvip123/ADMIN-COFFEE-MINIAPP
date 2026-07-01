import { useState } from "react";
import type { Order, OrderStatus, OrderType } from "../types";
import {
  Search,
  Clock,
  RefreshCw,
  CheckCircle,
  XCircle,
  X,
  Truck,
  Store,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAdmin } from "../context/useAdmin";

export default function AdminOrders() {
  const { orders, handleUpdateOrderStatus: onUpdateOrderStatus } = useAdmin();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | "All">(
    "All",
  );
  const [selectedType, setSelectedType] = useState<OrderType | "All">("All");

  // Drawer state for displaying full order details
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Compute stats
  const incomingCount = orders.filter((o) => o.status === "New").length;

  // Filter orders
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.items.some((i) =>
        i.name.toLowerCase().includes(searchTerm.toLowerCase()),
      );

    const matchesStatus =
      selectedStatus === "All" ? true : o.status === selectedStatus;
    const matchesType = selectedType === "All" ? true : o.type === selectedType;

    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-6 relative">
      {/* Filters Bento Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Quick Stats Widget */}
        <div className="col-span-1 bg-surface-container-lowest border border-stone-200/30 rounded-2xl p-6 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex justify-between items-start">
            <div className="p-2.5 bg-secondary-container text-on-secondary-container rounded-xl">
              <Clock className="w-4 h-4 text-secondary" />
            </div>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-wider bg-secondary-container/30 px-2 py-0.5 rounded-full font-display">
              Mới nhận
            </span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black text-primary font-display">
              {incomingCount}
            </p>
            <p className="text-xs text-on-surface-variant font-medium">
              Đơn hàng mới đang chờ xử lý
            </p>
          </div>
        </div>

        {/* Status & Type Filter Deck */}
        <div className="col-span-1 lg:col-span-3 bg-surface-container-lowest border border-stone-200/30 rounded-2xl p-6 flex flex-col justify-between">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full items-center">
            {/* Status Pills */}
            <div className="xl:col-span-8 space-y-2">
              <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider font-display block">
                Lọc theo trạng thái
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(
                  ["All", "New", "Preparing", "Delivered", "Cancelled"] as const
                ).map((status) => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold active:scale-95 transition-all ${
                      selectedStatus === status
                        ? "bg-primary text-white shadow-sm"
                        : "bg-surface-container-high text-on-surface-variant hover:bg-secondary-container/40 hover:text-on-secondary-container"
                    }`}
                  >
                    {status === "All"
                      ? "Tất cả đơn"
                      : status === "New"
                        ? "Đơn mới"
                        : status === "Preparing"
                          ? "Đang pha chế"
                          : status === "Delivered"
                            ? "Hoàn thành"
                            : "Đã hủy"}
                  </button>
                ))}
              </div>
            </div>

            {/* Separator */}
            <div className="hidden xl:block xl:col-span-1 h-10 w-px bg-outline-variant/40 mx-auto"></div>

            {/* Order Type */}
            <div className="xl:col-span-3 space-y-2">
              <label className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider font-display block">
                Loại hình mua hàng
              </label>
              <div className="flex gap-1.5 bg-surface-container-high p-1 rounded-xl">
                {(["All", "Delivery", "Pickup"] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`flex-1 text-center py-1 rounded-lg text-xs font-semibold transition-all ${
                      selectedType === type
                        ? "bg-white text-primary shadow-sm"
                        : "text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    {type === "All"
                      ? "Tất cả"
                      : type === "Delivery"
                        ? "Giao hàng"
                        : "Mang đi"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="flex bg-surface-container-low p-2 rounded-2xl items-center gap-3 shadow-inner">
        <div className="flex-1 relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm đơn hàng theo tên khách hàng, mã đơn, hoặc tên món..."
            className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border-none ring-1 ring-stone-200/40 focus:ring-2 focus:ring-secondary text-xs transition-all outline-none"
          />
        </div>
      </div>

      {/* Orders Table Container */}
      <div className="bg-surface-container-lowest border border-stone-200/15 rounded-2xl shadow-[0_8px_30px_rgba(93,64,55,0.03)] overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/50 border-b border-stone-200/15">
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                  Mã Đơn
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                  Khách Hàng
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                  Chi Tiết Đơn
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                  Thời Gian
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                  Thanh Toán
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                  Trạng Thái
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                  Hành Động
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/15">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-12 text-center text-xs font-semibold text-on-surface-variant"
                  >
                    Không tìm thấy đơn hàng phù hợp với điều kiện lọc
                  </td>
                </tr>
              ) : (
                filteredOrders.map((o) => (
                  <tr
                    key={o.id}
                    className="hover:bg-surface-container-low/30 transition-colors"
                  >
                    {/* Order ID */}
                    <td className="px-6 py-5">
                      <span className="font-bold text-primary font-display">
                        {o.id}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-surface-variant text-primary flex items-center justify-center font-bold text-[11px] border border-stone-200/30">
                          {o.customerAvatarText}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs font-bold text-on-surface font-display leading-tight">
                            {o.customerName}
                          </span>
                          <span className="text-[10px] text-on-surface-variant">
                            {o.customerPhone}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Details */}
                    <td className="px-6 py-5">
                      <div className="text-xs max-w-xs">
                        <span className="font-semibold text-on-surface">
                          {o.items
                            .map((item) => `${item.quantity}x ${item.name}`)
                            .join(", ")}
                        </span>
                        {o.note && (
                          <p className="text-[10px] text-on-surface-variant mt-1 italic">
                            Ghi chú: {o.note}
                          </p>
                        )}
                      </div>
                    </td>

                    {/* Time */}
                    <td className="px-6 py-5">
                      <div className="flex flex-col text-xs">
                        <span className="font-semibold text-on-surface">
                          {o.time}
                        </span>
                        <span className="text-[10px] text-on-surface-variant">
                          {o.timeAgo === "Just now"
                            ? "Vừa xong"
                            : o.timeAgo === "5 mins ago"
                              ? "5 phút trước"
                              : o.timeAgo === "12 mins ago"
                                ? "12 phút trước"
                                : o.timeAgo === "1 hour ago"
                                  ? "1 giờ trước"
                                  : o.timeAgo}
                        </span>
                      </div>
                    </td>

                    {/* Payment Status */}
                    <td className="px-6 py-5">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase font-display border ${
                          o.paymentStatus === "PAID"
                            ? "bg-secondary-container/40 text-on-secondary-container border-secondary-container/20"
                            : o.paymentStatus === "UNPAID"
                              ? "bg-error-container/40 text-on-error-container border-error-container/20"
                              : "bg-surface-container-high text-on-surface-variant border-surface-variant"
                        }`}
                      >
                        {o.paymentStatus === "PAID"
                          ? "Đã thanh toán"
                          : "Chưa trả"}
                      </span>
                    </td>

                    {/* Status Indicator */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-1.5">
                        {o.status === "New" && (
                          <>
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
                            <span className="text-xs font-bold text-blue-600 font-display">
                              MỚI
                            </span>
                          </>
                        )}
                        {o.status === "Preparing" && (
                          <div className="flex items-center gap-1 text-secondary">
                            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                            <span className="text-xs font-bold font-display">
                              Pha chế
                            </span>
                          </div>
                        )}
                        {o.status === "Delivered" && (
                          <div className="flex items-center gap-1 text-on-surface-variant">
                            <CheckCircle className="w-3.5 h-3.5 text-secondary" />
                            <span className="text-xs font-semibold font-display">
                              Đã giao
                            </span>
                          </div>
                        )}
                        {o.status === "Cancelled" && (
                          <div className="flex items-center gap-1 text-error">
                            <XCircle className="w-3.5 h-3.5" />
                            <span className="text-xs font-semibold font-display">
                              Đã hủy
                            </span>
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        {o.status === "New" && (
                          <button
                            onClick={() =>
                              onUpdateOrderStatus(o.id, "Preparing")
                            }
                            className="bg-primary hover:bg-primary-container text-white px-3 py-1 rounded-xl text-[10px] font-bold uppercase transition-colors whitespace-nowrap"
                          >
                            Nhận đơn
                          </button>
                        )}
                        {o.status === "Preparing" && (
                          <button
                            onClick={() =>
                              onUpdateOrderStatus(o.id, "Delivered")
                            }
                            className="bg-secondary hover:opacity-95 text-white px-3 py-1 rounded-xl text-[10px] font-bold uppercase transition-colors whitespace-nowrap"
                          >
                            Xong
                          </button>
                        )}
                        <button
                          onClick={() => setSelectedOrder(o)}
                          className="bg-surface-container-high hover:bg-surface-variant text-on-surface px-3 py-1 rounded-xl text-[10px] font-bold transition-colors whitespace-nowrap"
                        >
                          Chi tiết
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide Overlay (Order Detail Modal Drawer) */}
      <AnimatePresence>
        {selectedOrder && (
          <>
            {/* Backdrop blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[99]"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-white border-l border-stone-200/30 shadow-2xl z-[100] flex flex-col font-sans"
            >
              {/* Header */}
              <div className="p-6 flex items-center justify-between border-b border-stone-200/30">
                <div>
                  <h3 className="font-bold text-lg text-primary font-display">
                    Đơn hàng {selectedOrder.id}
                  </h3>
                  <p className="text-[10px] text-on-surface-variant">
                    {selectedOrder.timeAgo === "Just now"
                      ? "Vừa đặt xong"
                      : selectedOrder.timeAgo === "5 mins ago"
                        ? "5 phút trước"
                        : selectedOrder.timeAgo === "12 mins ago"
                          ? "12 phút trước"
                          : selectedOrder.timeAgo === "1 hour ago"
                            ? "1 giờ trước"
                            : selectedOrder.timeAgo}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors text-on-surface-variant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 p-6 overflow-y-auto space-y-6">
                {/* Method / Logistics */}
                <div className="flex items-center gap-3 p-3.5 bg-secondary-container/25 rounded-2xl border border-secondary-container/10">
                  <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-white">
                    {selectedOrder.type === "Delivery" ? (
                      <Truck className="w-5 h-5" />
                    ) : (
                      <Store className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-primary font-display">
                      {selectedOrder.type === "Delivery"
                        ? "Giao hàng tận nơi"
                        : "Khách tự đến nhận"}
                    </p>
                    <p className="text-[10px] text-on-surface-variant">
                      {selectedOrder.type === "Delivery"
                        ? "Cự ly: 2.4km từ chi nhánh"
                        : "Nhận tại Brew & Bloom Pasteur"}
                    </p>
                  </div>
                </div>

                {/* Items detail list */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-wider font-display">
                    Món đã đặt
                  </h4>

                  <div className="space-y-2">
                    {selectedOrder.items.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center bg-surface p-3 rounded-xl border border-stone-200/30"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-extrabold text-secondary text-xs">
                            {item.quantity}x
                          </span>
                          <div>
                            <span className="text-xs font-bold text-primary font-display">
                              {item.name}
                            </span>
                            {item.options && (
                              <p className="text-[9px] text-on-surface-variant">
                                {item.options}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="font-bold text-primary text-xs">
                          {(
                            (item.priceVnd || item.price * 10000) *
                            item.quantity
                          ).toLocaleString("vi-VN")}{" "}
                          ₫
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total Summary Breakdown */}
                <div className="bg-surface p-4 rounded-xl border border-stone-200/30 space-y-2">
                  <div className="flex justify-between text-xs text-on-surface-variant">
                    <span>Tạm tính</span>
                    <span>
                      {(
                        selectedOrder.totalPriceVnd ||
                        selectedOrder.totalPrice * 10000
                      ).toLocaleString("vi-VN")}{" "}
                      ₫
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-on-surface-variant">
                    <span>Phí vận chuyển</span>
                    <span>
                      {selectedOrder.type === "Delivery"
                        ? "15.000 ₫"
                        : "Miễn phí"}
                    </span>
                  </div>
                  <div className="h-px bg-outline-variant/30 my-1"></div>
                  <div className="flex justify-between text-sm font-bold text-primary">
                    <span>Tổng cộng</span>
                    <span>
                      {(
                        (selectedOrder.totalPriceVnd ||
                          selectedOrder.totalPrice * 10000) +
                        (selectedOrder.type === "Delivery" ? 15000 : 0)
                      ).toLocaleString("vi-VN")}{" "}
                      ₫
                    </span>
                  </div>
                </div>

                {/* Note */}
                {selectedOrder.note && (
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider font-display">
                      Lời nhắn của khách
                    </h4>
                    <p className="text-xs bg-surface p-3 rounded-xl text-on-surface-variant italic border border-stone-200/30">
                      "{selectedOrder.note}"
                    </p>
                  </div>
                )}

                {/* Address */}
                {selectedOrder.address && (
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider font-display">
                      Địa chỉ giao hàng
                    </h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {selectedOrder.address}
                    </p>
                  </div>
                )}

                {/* Customer CRM quick view link */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-wider font-display">
                    Thông tin khách hàng
                  </h4>
                  <div className="text-xs space-y-1">
                    <p className="font-semibold text-on-surface">
                      {selectedOrder.customerName}
                    </p>
                    <p className="text-on-surface-variant">
                      {selectedOrder.customerPhone}
                    </p>
                  </div>
                </div>
              </div>

              {/* Drawer Action Footer */}
              <div className="p-6 bg-surface border-t border-stone-200/30 space-y-2">
                {selectedOrder.status === "New" && (
                  <button
                    onClick={() => {
                      onUpdateOrderStatus(selectedOrder.id, "Preparing");
                      setSelectedOrder(null);
                    }}
                    className="w-full py-3 bg-primary hover:bg-primary-container text-white font-bold rounded-xl shadow-md transition-all text-xs uppercase tracking-wider font-display"
                  >
                    Duyệt nhận đơn
                  </button>
                )}
                {selectedOrder.status === "Preparing" && (
                  <button
                    onClick={() => {
                      onUpdateOrderStatus(selectedOrder.id, "Delivered");
                      setSelectedOrder(null);
                    }}
                    className="w-full py-3 bg-secondary text-white font-bold rounded-xl shadow-md transition-all text-xs uppercase tracking-wider font-display"
                  >
                    Hoàn thành pha chế
                  </button>
                )}
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="w-full py-3 bg-surface-container-high text-on-surface font-semibold rounded-xl transition-all text-xs"
                >
                  Đóng chi tiết
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
