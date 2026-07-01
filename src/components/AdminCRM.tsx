import { useState, type FormEvent } from "react";
import type { BloomRule } from "../types";
import {
  Search,
  Filter,
  Download,
  ArrowRight,
  Share2,
  Award,
  Megaphone,
  Plus,
  X,
  MoreVertical,
  Cake,
  Coins,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAdmin } from "../context/useAdmin";

export default function AdminCRM() {
  const {
    customers,
    bloomRules,
    banners,
    handleUpdateBanner: onUpdateBanner,
    handleUpdateRules: onUpdateRules,
  } = useAdmin();
  const [searchTerm, setSearchTerm] = useState("");

  // Modals
  const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);

  // Form states for Banner Launch
  const [bannerTag, setBannerTag] = useState("ƯU ĐÃI ĐẶC BIỆT");
  const [bannerTitle, setBannerTitle] = useState(
    "Mua 1 Tặng 1 cà phê Cold Brew đặc trưng",
  );
  const [bannerImage, setBannerImage] = useState(
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800",
  );

  // Form states for Rules Edit
  const [editedRules, setEditedRules] = useState<BloomRule[]>(bloomRules);

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const getRuleIcon = (iconName: string) => {
    switch (iconName) {
      case "payments":
        return <Coins className="w-4 h-4" />;
      case "cake":
        return <Cake className="w-4 h-4" />;
      case "share":
        return <Share2 className="w-4 h-4" />;
      default:
        return <Award className="w-4 h-4" />;
    }
  };

  const handleLaunchBanner = (e: FormEvent) => {
    e.preventDefault();
    onUpdateBanner({
      tag: bannerTag.toUpperCase(),
      title: bannerTitle,
      image: bannerImage,
    });
    setIsBannerModalOpen(false);
  };

  const handleSaveRules = (e: FormEvent) => {
    e.preventDefault();
    onUpdateRules(editedRules);
    setIsRulesModalOpen(false);
  };

  const handleRuleChange = (index: number, description: string) => {
    const copy = [...editedRules];
    copy[index] = { ...copy[index], description };
    setEditedRules(copy);
  };

  return (
    <div className="space-y-6">
      {/* Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar: Loyalty & Banners */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          {/* Point Rules Card */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_8px_30px_rgba(93,64,55,0.06)] border border-stone-200/15">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-black text-primary font-display">
                Tích lũy Bloom
              </h3>
              <button
                onClick={() => {
                  setEditedRules(bloomRules);
                  setIsRulesModalOpen(true);
                }}
                className="text-secondary font-bold text-xs hover:underline font-display"
              >
                Sửa tất cả
              </button>
            </div>

            <div className="space-y-3">
              {bloomRules.map((rule) => (
                <div
                  key={rule.id}
                  onClick={() => {
                    setEditedRules(bloomRules);
                    setIsRulesModalOpen(true);
                  }}
                  className="p-3.5 bg-background hover:bg-surface-container-low cursor-pointer rounded-xl flex items-center justify-between border border-stone-200/15 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${rule.color}`}
                    >
                      {getRuleIcon(rule.icon)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-on-surface font-display">
                        {rule.name === "Order Earning"
                          ? "Tích lũy chi tiêu"
                          : rule.name === "Referral Bloom"
                            ? "Giới thiệu bạn mới"
                            : rule.name === "Streak Multiplier"
                              ? "Chuỗi đặt hàng"
                              : rule.name}
                      </p>
                      <p className="text-[10px] text-on-surface-variant font-medium">
                        {rule.description}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-outline opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                </div>
              ))}
            </div>
          </section>

          {/* Active Banner Control Block */}
          <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0_8px_30px_rgba(93,64,55,0.06)] border border-stone-200/15">
            <h3 className="text-base font-black text-primary font-display mb-5">
              Banner đang hoạt động
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {/* Displaying Current Active Banner */}
              <div className="group relative h-36 rounded-xl overflow-hidden shadow-sm">
                <img
                  src={
                    banners[0]?.image ||
                    "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=800"
                  }
                  alt="Banner ad"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-115"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-3">
                  <span className="bg-secondary text-white text-[8px] uppercase font-bold px-1.5 py-0.5 rounded w-fit mb-1 font-display">
                    {banners[0]?.tag || "BANNER NỔI BẬT"}
                  </span>
                  <p className="text-white font-bold text-xs leading-tight font-display">
                    {banners[0]?.title || "Nhân đôi điểm thưởng Matcha"}
                  </p>
                </div>
              </div>

              {/* Secondary add banner dummy exact box matching mockup with swirl */}
              <div
                onClick={() => setIsBannerModalOpen(true)}
                className="group relative h-28 rounded-xl overflow-hidden cursor-pointer border border-dashed border-stone-200/30 hover:border-secondary flex items-center justify-center bg-surface-container-low transition-all"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-20 filter grayscale"
                  style={{
                    backgroundImage:
                      "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCDHki9DFDe8XmSsH-VStIpm9IQK9HZ0Bxl9abfbPkwQJK8GgiFB4QAybAdU-Poir-GDalTIgwYs5VatasEY81VnAR2xwmv8T00W6I42nnmqAobAAQK_R3W8jIWvzr85DLXS3Ng-iYEl7DyoraDY2BrAouI4uwnESfnR3aSvht8dbU_c_2ujMGvPBDNBGd32iScsFzlaIr_9gNzxVipTMXuCxSJeoiGEGDvpIQPbg1SyT9QU6E5he4GRrl0fHFlYtGGY5NLMhWQn-gJ')",
                  }}
                />
                <div className="relative z-10 flex flex-col items-center text-on-surface-variant group-hover:text-secondary">
                  <Plus className="w-6 h-6 mb-1" />
                  <span className="text-[10px] font-bold uppercase tracking-wider font-display">
                    Tạo Banner mới
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsBannerModalOpen(true)}
              className="w-full mt-5 py-3 bg-secondary hover:bg-secondary/95 text-white rounded-xl font-bold text-xs active:scale-[0.98] transition-all flex items-center justify-center gap-2 font-display uppercase tracking-wider shadow-sm"
            >
              <Megaphone className="w-4 h-4" />
              <span>Phát hành Banner mới</span>
            </button>
          </section>
        </div>

        {/* Customer list and statistics */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-2xl shadow-[0_8px_30px_rgba(93,64,55,0.06)] border border-stone-200/15 overflow-hidden">
            {/* Header controls */}
            <div className="p-6 border-b border-stone-200/15 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-on-surface font-display">
                  Cơ sở dữ liệu khách hàng
                </h3>
                <p className="text-xs text-on-surface-variant">
                  Quản lý {filteredCustomers.length} thành viên thân thiết đang
                  hoạt động
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-3.5 h-3.5" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Tìm theo tên hoặc email..."
                    className="pl-9 pr-4 py-1.5 bg-surface rounded-xl border-none ring-1 ring-stone-200/40 focus:ring-2 focus:ring-secondary outline-none text-xs w-48 transition-all"
                  />
                </div>
                <button className="flex items-center gap-1 px-3 py-2 rounded-xl bg-surface-container-high text-on-surface-variant font-bold text-xs hover:bg-surface-variant transition-colors">
                  <Filter className="w-3.5 h-3.5" />
                  Bộ lọc
                </button>
                <button className="flex items-center gap-1 px-3 py-2 rounded-xl bg-primary text-white font-bold text-xs hover:opacity-95 transition-all">
                  <Download className="w-3.5 h-3.5" />
                  Xuất file
                </button>
              </div>
            </div>

            {/* Customers table */}
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container/40 border-b border-stone-200/15">
                    <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-display">
                      Khách hàng
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-display">
                      Hạng thành viên
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-display">
                      Điểm tích lũy Bloom
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest font-display">
                      Giao dịch cuối
                    </th>
                    <th className="px-6 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest text-right font-display">
                      Thao tác
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  {filteredCustomers.map((c) => (
                    <tr
                      key={c.id}
                      className="hover:bg-surface-container-low/30 transition-colors group"
                    >
                      {/* Customer Info */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border border-stone-200/15 ${
                              c.membership === "Diamond"
                                ? "bg-secondary-container text-on-secondary-container"
                                : c.membership === "Gold"
                                  ? "bg-primary-fixed text-on-primary-fixed"
                                  : "bg-tertiary-fixed text-on-tertiary-fixed-variant"
                            }`}
                          >
                            {c.avatarText}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-on-surface font-display">
                              {c.name}
                            </p>
                            <p className="text-[10px] text-on-surface-variant font-medium">
                              {c.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Tier Badge */}
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[9px] font-bold tracking-tight uppercase ${
                            c.membership === "Diamond"
                              ? "bg-gradient-to-r from-tertiary to-tertiary-container text-white"
                              : c.membership === "Gold"
                                ? "bg-gradient-to-r from-primary to-primary-container text-white"
                                : "bg-surface-variant text-on-surface-variant"
                          }`}
                        >
                          {c.membership === "Diamond"
                            ? "Kim Cương"
                            : c.membership === "Gold"
                              ? "Vàng"
                              : "Bạc"}
                        </span>
                      </td>

                      {/* Points balance */}
                      <td className="px-6 py-4">
                        <p className="text-xs font-bold text-primary font-display">
                          {c.points.toLocaleString("vi-VN")} điểm
                        </p>
                      </td>

                      {/* Last Purchase */}
                      <td className="px-6 py-4">
                        <p className="text-xs text-on-surface-variant font-medium">
                          {c.lastPurchase}
                        </p>
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4 text-right">
                        <button className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-surface-variant rounded-full text-on-surface-variant transition-all">
                          <MoreVertical className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Statistics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-secondary-container p-5 rounded-2xl border border-secondary-container/20 shadow-sm">
              <p className="text-on-secondary-container text-[11px] font-bold uppercase tracking-wider font-display mb-1">
                Thành viên mới
              </p>
              <h4 className="text-2xl font-black text-secondary font-display">
                +124{" "}
                <span className="text-xs font-semibold ml-1 opacity-80">
                  tuần này
                </span>
              </h4>
            </div>

            <div className="bg-primary-fixed p-5 rounded-2xl border border-primary-fixed-dim/20 shadow-sm">
              <p className="text-on-primary-fixed text-[11px] font-bold uppercase tracking-wider font-display mb-1">
                Điểm trung bình
              </p>
              <h4 className="text-2xl font-black text-primary font-display">
                2.480{" "}
                <span className="text-xs font-semibold ml-1 opacity-80">
                  mỗi hội viên
                </span>
              </h4>
            </div>

            <div className="bg-tertiary-fixed p-5 rounded-2xl border border-tertiary-fixed-dim/20 shadow-sm">
              <p className="text-on-tertiary-fixed-variant text-[11px] font-bold uppercase tracking-wider font-display mb-1">
                Tỷ lệ quy đổi quà
              </p>
              <h4 className="text-2xl font-black text-tertiary font-display">
                42%{" "}
                <span className="text-xs font-semibold ml-1 opacity-80">
                  hoạt động
                </span>
              </h4>
            </div>
          </div>
        </div>
      </div>

      {/* Banner Campaign Creation Modal */}
      <AnimatePresence>
        {isBannerModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBannerModalOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs z-[99]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white p-6 rounded-3xl shadow-2xl z-[100] border border-stone-200/20 font-sans"
            >
              <div className="flex justify-between items-center border-b border-stone-200/15 pb-3 mb-4">
                <h3 className="text-sm font-bold text-primary flex items-center gap-1.5 font-display uppercase tracking-wider">
                  <Megaphone className="w-4 h-4 text-secondary" />
                  Phát hành chiến dịch Banner mới
                </h3>
                <button
                  onClick={() => setIsBannerModalOpen(false)}
                  className="p-1 hover:bg-surface-container rounded-full text-on-surface-variant transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleLaunchBanner} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                    Thẻ Banner / Danh mục khuyến mãi
                  </label>
                  <input
                    type="text"
                    required
                    value={bannerTag}
                    onChange={(e) => setBannerTag(e.target.value)}
                    placeholder="ƯU ĐÃI ĐẶC BIỆT, KHUYẾN MÃI CUỐI TUẦN..."
                    className="w-full text-xs p-2.5 bg-surface rounded-xl border-none ring-1 ring-surface-variant focus:ring-2 focus:ring-secondary outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                    Khẩu hiệu / Tiêu đề quảng cáo
                  </label>
                  <input
                    type="text"
                    required
                    value={bannerTitle}
                    onChange={(e) => setBannerTitle(e.target.value)}
                    placeholder="Giảm ngay 15% cho tất cả các loại bánh ngọt sau 15h!"
                    className="w-full text-xs p-2.5 bg-surface rounded-xl border-none ring-1 ring-surface-variant focus:ring-2 focus:ring-secondary outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                    Hình ảnh nền chiến dịch
                  </label>
                  <select
                    value={bannerImage}
                    onChange={(e) => setBannerImage(e.target.value)}
                    className="w-full text-xs p-2.5 bg-surface rounded-xl border-none ring-1 ring-surface-variant focus:ring-2 focus:ring-secondary outline-none"
                  >
                    <option value="https://lh3.googleusercontent.com/aida-public/AB6AXuCcOXoux3Ijh4nPPJy9EQCnBKu9QkcEd9HQitZq0vjGswGDzwBN4eDIAcSzPuxH_0xmvUY5dvoP91rub4YA6MNCA-UXJNvthgQeDFsN0TC-XwJwUcjUN_kt61-zXgDPxwIfX7AilKcaMW0mXj2dc6RwRo-vWZ9CAUdZVpjZbCawuGTQ6HMh57Tw952y6XqcSf7ahOe0g3xCLPokTd1PSuXEus1bVOZAn6IYcDshwO1R3VxDmj6mnKKV-4qn2ygSYdk2x_YOwFcl1O6v">
                      Trà xanh Matcha Latte tươi tắn
                    </option>
                    <option value="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800">
                      Ấm phin cà phê thơm ngát
                    </option>
                    <option value="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800">
                      Tách Latte Art bọt mịn tinh tế
                    </option>
                  </select>
                </div>

                {/* Live Preview Display Box */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-display block">
                    Xem trước hiển thị trên Mobile app
                  </label>
                  <div className="relative h-24 rounded-xl overflow-hidden border border-stone-200/30">
                    <img
                      src={bannerImage}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-2.5">
                      <span className="bg-secondary text-white text-[8px] uppercase font-bold px-1 rounded w-fit mb-0.5">
                        {bannerTag}
                      </span>
                      <p className="text-white font-bold text-[10px] leading-tight font-display">
                        {bannerTitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsBannerModalOpen(false)}
                    className="flex-1 bg-surface-container-high hover:bg-surface-variant text-on-surface text-xs font-bold py-3 rounded-xl"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-secondary hover:opacity-95 text-white text-xs font-bold py-3 rounded-xl shadow-md uppercase tracking-wider font-display"
                  >
                    Công bố chiến dịch
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Rules Editor Modal */}
      <AnimatePresence>
        {isRulesModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRulesModalOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs z-[99]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white p-6 rounded-3xl shadow-2xl z-[100] border border-stone-200/20 font-sans"
            >
              <div className="flex justify-between items-center border-b border-stone-200/15 pb-3 mb-4">
                <h3 className="text-sm font-bold text-primary flex items-center gap-1.5 font-display uppercase tracking-wider">
                  <Award className="w-4 h-4 text-secondary" />
                  Cấu hình quy tắc tích điểm thưởng Bloom
                </h3>
                <button
                  onClick={() => setIsRulesModalOpen(false)}
                  className="p-1 hover:bg-surface-container rounded-full text-on-surface-variant transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveRules} className="space-y-4">
                {editedRules.map((rule, idx) => (
                  <div
                    key={rule.id}
                    className="space-y-1 bg-surface p-3 rounded-2xl border border-stone-200/15"
                  >
                    <span className="text-[10px] font-bold text-primary uppercase font-display block">
                      {rule.name === "Order Earning"
                        ? "Tích lũy chi tiêu"
                        : rule.name === "Referral Bloom"
                          ? "Giới thiệu bạn mới"
                          : rule.name === "Streak Multiplier"
                            ? "Chuỗi đặt hàng"
                            : rule.name}
                    </span>
                    <input
                      type="text"
                      required
                      value={rule.description}
                      onChange={(e) => handleRuleChange(idx, e.target.value)}
                      placeholder="Mô tả cơ chế tích lũy"
                      className="w-full text-xs p-2 bg-white rounded-lg border-none ring-1 ring-surface-variant focus:ring-2 focus:ring-secondary outline-none mt-1"
                    />
                  </div>
                ))}

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsRulesModalOpen(false)}
                    className="flex-1 bg-surface-container-high hover:bg-surface-variant text-on-surface text-xs font-bold py-3 rounded-xl"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary text-white text-xs font-bold py-3 rounded-xl shadow-md uppercase tracking-wider font-display"
                  >
                    Áp dụng quy tắc
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
