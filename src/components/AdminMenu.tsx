import { useState, type FormEvent } from "react";
import type { Product, ProductCategory } from "../types";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Filter,
  ArrowUpDown,
  X,
  Coffee,
  CupSoda,
  Cookie,
  Sparkles,
  Leaf,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAdmin } from "../context/useAdmin";

export default function AdminMenu() {
  const {
    products,
    handleAddProduct: onAddProduct,
    handleUpdateProduct: onUpdateProduct,
    handleDeleteProduct: onDeleteProduct,
  } = useAdmin();
  const [selectedCategory, setSelectedCategory] =
    useState<ProductCategory>("Coffee");
  const [searchTerm, setSearchTerm] = useState("");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form states
  const [formName, setFormName] = useState("");
  const [formSubname, setFormSubname] = useState("");
  const [formCategory, setFormCategory] = useState<ProductCategory>("Coffee");
  const [formPrice, setFormPrice] = useState(5.5);
  const [formPriceVnd, setFormPriceVnd] = useState(55000);
  const [formDetails, setFormDetails] = useState("");
  const [formStatus, setFormStatus] = useState<"Available" | "Out of Stock">(
    "Available",
  );

  // Compute category counts
  const categoryCounts = {
    Coffee: products.filter((p) => p.category === "Coffee").length + 18, // baseline + current
    Tea: products.filter((p) => p.category === "Tea").length + 10,
    Juice: products.filter((p) => p.category === "Juice").length + 6,
    Pastry: products.filter((p) => p.category === "Pastry").length + 12,
  };

  // Compute inventory health (percentage in stock)
  const inStockCount = products.filter((p) => p.status === "Available").length;
  const totalCount = products.length;
  const inventoryHealthPct =
    totalCount > 0 ? Math.round((inStockCount / totalCount) * 100) : 92;

  // Filter products by search and category
  const filteredProducts = products.filter((p) => {
    const matchesCategory = p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.details.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormName("");
    setFormSubname("");
    setFormCategory(selectedCategory);
    setFormPrice(5.5);
    setFormPriceVnd(55000);
    setFormDetails("Đá / Ít đường");
    setFormStatus("Available");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p: Product) => {
    setEditingProduct(p);
    setFormName(p.name);
    setFormSubname(p.subname);
    setFormCategory(p.category);
    setFormPrice(p.price);
    setFormPriceVnd(p.priceVnd);
    setFormDetails(p.details);
    setFormStatus(p.status);
    setIsModalOpen(true);
  };

  const handleSaveProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingProduct) {
      // Edit mode
      const updated: Product = {
        ...editingProduct,
        name: formName,
        subname: formSubname || formName,
        category: formCategory,
        price: Number(formPrice),
        priceVnd: Number(formPriceVnd),
        details: formDetails,
        status: formStatus,
      };
      onUpdateProduct(updated);
    } else {
      // Add mode - Select high quality unsplash coffee shop placeholders matching category
      let image: string;
      if (formCategory === "Coffee") {
        image =
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=300";
      } else if (formCategory === "Tea") {
        image =
          "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=300";
      } else if (formCategory === "Juice") {
        image =
          "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&q=80&w=300";
      } else {
        image =
          "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=300";
      }

      const created: Product = {
        id: `prod-${Date.now()}`,
        name: formName,
        subname: formSubname || formName,
        category: formCategory,
        price: Number(formPrice),
        priceVnd: Number(formPriceVnd),
        image,
        status: formStatus,
        details: formDetails,
      };
      onAddProduct(created);
    }
    setIsModalOpen(false);
  };

  const handleToggleStatus = (p: Product) => {
    const updated: Product = {
      ...p,
      status: p.status === "Available" ? "Out of Stock" : "Available",
    };
    onUpdateProduct(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-on-surface font-display leading-tight">
            Quản Lý Thực Đơn
          </h2>
          <p className="text-xs text-on-surface-variant max-w-md">
            Chăm chút thực đơn và quản lý nguồn nguyên liệu cung ứng hàng ngày
            cho Brew & Bloom.
          </p>
        </div>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-2 bg-primary hover:bg-primary-container text-white px-5 py-3 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all group font-bold text-xs uppercase tracking-wider font-display"
        >
          <Plus className="w-4 h-4" />
          <span>Thêm món mới</span>
        </button>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Categories Sidebar */}
        <aside className="md:col-span-3 space-y-4">
          <div className="bg-surface-container-lowest p-4 rounded-3xl shadow-[0_8px_30px_rgba(93,64,55,0.04)] border border-stone-200/30">
            <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-2 mb-3 font-display">
              Danh mục
            </h3>
            <div className="space-y-1.5">
              <button
                onClick={() => setSelectedCategory("Coffee")}
                className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all ${
                  selectedCategory === "Coffee"
                    ? "bg-secondary-container text-on-secondary-container font-bold shadow-sm"
                    : "hover:bg-surface-container text-on-surface-variant"
                }`}
              >
                <div className="flex items-center gap-2.5 text-xs">
                  <Coffee className="w-4 h-4" />
                  <span className="font-display">Cà phê</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                    selectedCategory === "Coffee"
                      ? "bg-on-secondary-container/10"
                      : "bg-surface-container-high"
                  }`}
                >
                  {categoryCounts.Coffee}
                </span>
              </button>

              <button
                onClick={() => setSelectedCategory("Tea")}
                className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all ${
                  selectedCategory === "Tea"
                    ? "bg-secondary-container text-on-secondary-container font-bold shadow-sm"
                    : "hover:bg-surface-container text-on-surface-variant"
                }`}
              >
                <div className="flex items-center gap-2.5 text-xs">
                  <Leaf className="w-4 h-4" />
                  <span className="font-display">Trà thảo mộc</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                    selectedCategory === "Tea"
                      ? "bg-on-secondary-container/10"
                      : "bg-surface-container-high"
                  }`}
                >
                  {categoryCounts.Tea}
                </span>
              </button>

              <button
                onClick={() => setSelectedCategory("Juice")}
                className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all ${
                  selectedCategory === "Juice"
                    ? "bg-secondary-container text-on-secondary-container font-bold shadow-sm"
                    : "hover:bg-surface-container text-on-surface-variant"
                }`}
              >
                <div className="flex items-center gap-2.5 text-xs">
                  <CupSoda className="w-4 h-4" />
                  <span className="font-display font-semibold">
                    Trà trái cây & Ép
                  </span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                    selectedCategory === "Juice"
                      ? "bg-on-secondary-container/10"
                      : "bg-surface-container-high"
                  }`}
                >
                  {categoryCounts.Juice}
                </span>
              </button>

              <button
                onClick={() => setSelectedCategory("Pastry")}
                className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all ${
                  selectedCategory === "Pastry"
                    ? "bg-secondary-container text-on-secondary-container font-bold shadow-sm"
                    : "hover:bg-surface-container text-on-surface-variant"
                }`}
              >
                <div className="flex items-center gap-2.5 text-xs">
                  <Cookie className="w-4 h-4" />
                  <span className="font-display">Bánh ngọt</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                    selectedCategory === "Pastry"
                      ? "bg-on-secondary-container/10"
                      : "bg-surface-container-high"
                  }`}
                >
                  {categoryCounts.Pastry}
                </span>
              </button>
            </div>
          </div>

          {/* Glassmorphism Mini Insights */}
          <div className="relative overflow-hidden bg-secondary-container/20 p-5 rounded-3xl border border-stone-200/30">
            <div className="absolute top-0 right-0 w-16 h-16 bg-secondary/10 rounded-full translate-x-4 -translate-y-4"></div>
            <h4 className="text-[11px] font-bold text-on-secondary-container uppercase tracking-wider font-display mb-1">
              Tỷ lệ sẵn sàng
            </h4>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-on-secondary-container font-display">
                {inventoryHealthPct}%
              </span>
              <span className="text-[10px] text-on-secondary-container/80 font-semibold font-display">
                Đang mở bán
              </span>
            </div>
          </div>
        </aside>

        {/* Main Products Grid */}
        <div className="md:col-span-9 space-y-4">
          {/* Search bar, sorting */}
          <div className="bg-surface-container-low p-3 rounded-3xl flex flex-wrap gap-3 items-center justify-between shadow-inner">
            <div className="flex-1 min-w-[200px] relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Tìm món ăn, đồ uống trong danh mục...`}
                className="w-full pl-9 pr-4 py-2 bg-white rounded-xl border-none ring-1 ring-stone-200/40 focus:ring-2 focus:ring-secondary outline-none transition-all text-xs"
              />
            </div>
            <div className="flex gap-2">
              <button className="flex items-center gap-1 px-3.5 py-2 bg-white rounded-xl border border-stone-200/30 hover:bg-surface-container text-xs font-semibold text-on-surface-variant transition-colors">
                <Filter className="w-3.5 h-3.5" />
                <span>Bộ lọc</span>
              </button>
              <button className="flex items-center gap-1 px-3.5 py-2 bg-white rounded-xl border border-stone-200/30 hover:bg-surface-container text-xs font-semibold text-on-surface-variant transition-colors">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sắp xếp</span>
              </button>
            </div>
          </div>

          {/* Product list table */}
          <div className="bg-surface-container-lowest rounded-3xl shadow-[0_8px_30px_rgba(93,64,55,0.04)] border border-stone-200/30 overflow-hidden">
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-stone-200/30 bg-surface-container-low/30">
                    <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider font-display">
                      Món ăn / Nước uống
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider font-display">
                      Danh mục
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider font-display">
                      Đơn giá
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider font-display">
                      Mở bán
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-wider text-right font-display">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-variant/20">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-6 py-12 text-center text-xs font-semibold text-on-surface-variant"
                      >
                        Không tìm thấy sản phẩm nào trong danh mục này
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((p) => {
                      const isAvailable = p.status === "Available";
                      return (
                        <tr
                          key={p.id}
                          className={`group hover:bg-surface-container-low/20 transition-all ${
                            !isAvailable
                              ? "opacity-60 bg-surface-container-low/10"
                              : ""
                          }`}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-14 h-14 rounded-2xl overflow-hidden shadow-sm bg-surface-container border border-stone-200/30 flex-shrink-0 transition-all ${
                                  !isAvailable ? "grayscale" : ""
                                }`}
                              >
                                <img
                                  src={p.image}
                                  alt={p.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <div className="text-xs font-bold text-on-surface font-display">
                                  {p.name}
                                </div>
                                <div className="text-[10px] text-on-surface-variant font-medium">
                                  {p.details}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-2.5 py-1 bg-secondary-container/30 text-on-secondary-container rounded-lg text-[10px] font-bold uppercase font-display">
                              {p.category === "Coffee"
                                ? "Cà phê"
                                : p.category === "Tea"
                                  ? "Trà"
                                  : p.category === "Juice"
                                    ? "Nước ép"
                                    : "Bánh ngọt"}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-bold text-xs text-primary">
                            {p.priceVnd.toLocaleString("vi-VN")} ₫
                            <span className="text-[10px] text-on-surface-variant font-normal block">
                              ${p.price.toFixed(2)} USD
                            </span>
                          </td>

                          {/* Stock Switch Toggle exactly matching visual script */}
                          <td className="px-6 py-4">
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={isAvailable}
                                onChange={() => handleToggleStatus(p)}
                                className="sr-only peer"
                              />
                              <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-surface-variant/50 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                              <span
                                className={`ml-2 text-[10px] font-bold font-display ${
                                  isAvailable ? "text-on-surface" : "text-error"
                                }`}
                              >
                                {isAvailable ? "Đang bán" : "Hết hàng"}
                              </span>
                            </label>
                          </td>

                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => handleOpenEditModal(p)}
                                className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-lg transition-all"
                                title="Sửa sản phẩm"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => onDeleteProduct(p.id)}
                                className="p-2 text-on-surface-variant hover:text-error hover:bg-error-container/20 rounded-lg transition-all"
                                title="Xóa sản phẩm"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Modal for adding/editing product */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs z-[99]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white p-6 rounded-3xl shadow-2xl z-[100] border border-outline-variant/30 font-sans"
            >
              <div className="flex justify-between items-center border-b border-surface-container pb-3 mb-4">
                <h3 className="text-sm font-bold text-primary flex items-center gap-1.5 font-display uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-secondary" />
                  {editingProduct
                    ? "Cập Nhật Món Trong Thực Đơn"
                    : "Thêm Món Mới Vào Thực Đơn"}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 hover:bg-surface-container rounded-full text-on-surface-variant transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4">
                {/* Offering Name */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                    Tên món ăn / Đồ uống (Tiếng Anh / Gốc)
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Signature Cold Brew, Red Velvet Muffin..."
                    className="w-full text-xs p-2.5 bg-surface rounded-xl border-none ring-1 ring-surface-variant focus:ring-2 focus:ring-secondary outline-none transition-all"
                  />
                </div>

                {/* Subname / Vietnamese translation */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                    Tên Tiếng Việt hiển thị
                  </label>
                  <input
                    type="text"
                    value={formSubname}
                    onChange={(e) => setFormSubname(e.target.value)}
                    placeholder="Tên Tiếng Việt đầy đủ"
                    className="w-full text-xs p-2.5 bg-surface rounded-xl border-none ring-1 ring-surface-variant focus:ring-2 focus:ring-secondary outline-none transition-all"
                  />
                </div>

                {/* Category Selector */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                    Danh mục
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) =>
                      setFormCategory(e.target.value as ProductCategory)
                    }
                    className="w-full text-xs p-2.5 bg-surface rounded-xl border-none ring-1 ring-surface-variant focus:ring-2 focus:ring-secondary outline-none transition-all"
                  >
                    <option value="Coffee">Cà phê</option>
                    <option value="Tea">Trà thảo mộc</option>
                    <option value="Juice">Trà trái cây & Ép</option>
                    <option value="Pastry">Bánh ngọt</option>
                  </select>
                </div>

                {/* Prices: USD & VND */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                      Đơn giá (VND)
                    </label>
                    <input
                      type="number"
                      step="1000"
                      required
                      value={formPriceVnd}
                      onChange={(e) => {
                        const vnd = Number(e.target.value);
                        setFormPriceVnd(vnd);
                        setFormPrice(Number((vnd / 10000).toFixed(2)));
                      }}
                      placeholder="55000"
                      className="w-full text-xs p-2.5 bg-surface rounded-xl border-none ring-1 ring-surface-variant focus:ring-2 focus:ring-secondary outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                      Giá trị quy đổi (USD)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formPrice}
                      onChange={(e) => setFormPrice(Number(e.target.value))}
                      placeholder="5.50"
                      className="w-full text-xs p-2.5 bg-surface rounded-xl border-none ring-1 ring-surface-variant focus:ring-2 focus:ring-secondary outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Serving Details */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider font-display">
                    Mô tả chi tiết / Định lượng
                  </label>
                  <input
                    type="text"
                    value={formDetails}
                    onChange={(e) => setFormDetails(e.target.value)}
                    placeholder="Đá / Ít đường / Sữa hạt..."
                    className="w-full text-xs p-2.5 bg-surface rounded-xl border-none ring-1 ring-surface-variant focus:ring-2 focus:ring-secondary outline-none transition-all"
                  />
                </div>

                {/* Availability */}
                <div className="flex items-center justify-between p-3 bg-surface rounded-2xl border border-surface-variant/30">
                  <span className="text-xs font-bold text-on-surface-variant font-display uppercase tracking-wider">
                    Cho phép phục vụ ngay
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formStatus === "Available"}
                      onChange={() =>
                        setFormStatus((prev) =>
                          prev === "Available" ? "Out of Stock" : "Available",
                        )
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-surface-variant/50 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
                  </label>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 bg-surface-container-high hover:bg-surface-variant text-on-surface text-xs font-bold py-3 rounded-xl transition-all"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary text-white text-xs font-bold py-3 rounded-xl transition-all shadow-md uppercase tracking-wider font-display"
                  >
                    Lưu món ăn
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
