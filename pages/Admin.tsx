import React, { useState } from "react";
import { Product, Order, OrderStatus } from "../types";
import {
  Plus,
  Edit2,
  Trash2,
  X,
  Save,
  Package,
  DollarSign,
  AlertTriangle,
  LayoutDashboard,
  ShoppingBag,
  List,
  Check,
  Clock,
  Truck,
  Bell,
  Upload,
  Image as ImageIcon,
  LogOut,
} from "lucide-react";
import { useUploadImage } from "../hooks";

interface AdminProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, "_id">) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onLogout: () => void;
  dict: any;
}

type Tab = "dashboard" | "products";

export const Admin: React.FC<AdminProps> = ({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onLogout,
  dict,
}) => {
  const [activeTab, setActiveTab] = useState<Tab>(() => {
    const saved = localStorage.getItem("adminTab");
    return (saved === "products" ? "products" : "dashboard") as Tab;
  });

  // Persist active tab
  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    localStorage.setItem("adminTab", tab);
  };

  // Product State
  const [isEditing, setIsEditing] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});
  const [uploadError, setUploadError] = useState<string | null>(null);

  // TanStack Query mutation for image upload
  const uploadImageMutation = useUploadImage();

  const initialProduct: Omit<Product, "_id"> = {
    name: "",
    description: "",
    price: 0,
    image: "",
  };

  const handleEdit = (product: Product) => {
    setCurrentProduct(product);
    setIsEditing(true);
  };

  const handleAdd = () => {
    setCurrentProduct({ ...initialProduct });
    setIsEditing(true);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);

    try {
      // Get token from user object in localStorage
      const userStr = localStorage.getItem("user");
      const user = userStr ? JSON.parse(userStr) : null;
      const token = user?.token || "";

      const data = await uploadImageMutation.mutateAsync({ file, token });

      setCurrentProduct({
        ...currentProduct,
        image: data.url,
      });
    } catch (error) {
      console.error("Error uploading image:", error);
      setUploadError(
        error instanceof Error ? error.message : "Failed to upload image",
      );
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    // Set default image if none provided
    const productToSave = {
      ...currentProduct,
      image:
        currentProduct.image ||
        "https://images.unsplash.com/photo-1610375461246-83c580083cba?auto=format&fit=crop&q=80&w=1000",
    };

    if (currentProduct._id) {
      onUpdateProduct(productToSave as Product);
    } else {
      const { _id, ...newProduct } = productToSave;
      onAddProduct(newProduct as Omit<Product, "_id">);
    }
    setIsEditing(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm(dict.admin.confirmDelete)) {
      onDeleteProduct(id);
    }
  };

  // Stats
  const totalValue = products.reduce((acc, p) => acc + (p.price || 0), 0);

  // Chart Data (Mock)
  const chartData = [65, 40, 75, 50, 85, 95, 70];
  const maxVal = Math.max(...chartData);

  return (
    <div className="pt-20 sm:pt-24 min-h-screen bg-white dark:bg-navy-950 flex transition-colors">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-navy-950 dark:bg-black text-white fixed top-24 bottom-0 pt-4 border-r border-gold-600/20 rtl:border-l rtl:border-r-0 rtl:right-0 ltr:left-0 z-30">
        <div className="px-6 mb-8">
          <h2 className="text-gold-500 font-serif font-bold text-xl">
            {dict.admin.title}
          </h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <button
            onClick={() => handleTabChange("dashboard")}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === "dashboard" ? "bg-gold-600 text-navy-950 font-bold" : "text-gray-400 hover:text-white hover:bg-navy-800"}`}
          >
            <LayoutDashboard className="h-5 w-5 mr-3 rtl:ml-3 rtl:mr-0" />
            {dict.admin.nav.dashboard}
          </button>
          <button
            onClick={() => handleTabChange("products")}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === "products" ? "bg-gold-600 text-navy-950 font-bold" : "text-gray-400 hover:text-white hover:bg-navy-800"}`}
          >
            <Package className="h-5 w-5 mr-3 rtl:ml-3 rtl:mr-0" />
            {dict.admin.nav.products}
          </button>
        </nav>
        <div className="px-4 pb-6 border-t border-gold-600/20 pt-4">
          <button
            onClick={() => {
              onLogout();
              localStorage.removeItem("auth-storage");
              localStorage.removeItem("token");
            }}
            className="w-full flex items-center px-4 py-3 rounded-lg transition-colors text-red-400 hover:text-white hover:bg-red-900/30"
          >
            <LogOut className="h-5 w-5 mr-3 rtl:ml-3 rtl:mr-0" />
            {dict.nav.logout}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 rtl:lg:mr-64 p-3 sm:p-6 lg:p-10 mb-20">
        {/* Mobile Tab Nav */}
        <div className="lg:hidden flex space-x-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => handleTabChange("dashboard")}
            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-bold ${activeTab === "dashboard" ? "bg-navy-900 text-gold-500" : "bg-white dark:bg-navy-900 text-gray-600 dark:text-gray-300"}`}
          >
            {dict.admin.nav.dashboard}
          </button>
          <button
            onClick={() => handleTabChange("products")}
            className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-bold ${activeTab === "products" ? "bg-navy-900 text-gold-500" : "bg-white dark:bg-navy-900 text-gray-600 dark:text-gray-300"}`}
          >
            {dict.admin.nav.products}
          </button>
        </div>

        {activeTab === "dashboard" && (
          <div className="space-y-6 animate-in fade-in">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="bg-white dark:bg-navy-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-navy-800 flex items-center">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full mr-4 rtl:ml-4 rtl:mr-0">
                  <Package className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-bold uppercase">
                    {dict.admin.totalProducts}
                  </p>
                  <p className="text-2xl font-bold text-navy-900 dark:text-white">
                    {products.length}
                  </p>
                </div>
              </div>
              <div className="bg-white dark:bg-navy-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-navy-800 flex items-center">
                <div className="p-3 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full mr-4 rtl:ml-4 rtl:mr-0">
                  <DollarSign className="h-8 w-8" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-bold uppercase">
                    {dict.admin.totalValue}
                  </p>
                  <p className="text-2xl font-bold text-navy-900 dark:text-white">
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                      maximumFractionDigits: 0,
                    }).format(totalValue)}
                  </p>
                </div>
              </div>
            </div>

            {/* Sales Chart */}
            <div className="bg-white dark:bg-navy-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-navy-800">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white mb-6">
                {dict.admin.weeklySales}
              </h3>
              <div className="h-48 flex items-end justify-between gap-2">
                {chartData.map((val, i) => (
                  <div
                    key={i}
                    className="w-full bg-blue-50 dark:bg-navy-800 rounded-t-lg relative group"
                  >
                    <div
                      className="absolute bottom-0 w-full bg-gold-500 rounded-t-lg transition-all duration-1000 group-hover:bg-gold-600"
                      style={{ height: `${(val / maxVal) * 100}%` }}
                    ></div>
                    <div className="absolute -top-8 w-full text-center text-xs text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      {val}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-400 dark:text-gray-500">
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
                <span>Sun</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "products" && (
          <div className="space-y-6 animate-in fade-in">
            <div className="bg-white dark:bg-navy-900 rounded-xl shadow-lg border border-gray-100 dark:border-navy-800 overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-navy-800 flex justify-between items-center bg-navy-950 dark:bg-black text-white">
                <h2 className="text-xl font-bold">{dict.admin.productsList}</h2>
                <button
                  onClick={handleAdd}
                  className="px-4 py-2 bg-gold-600 hover:bg-gold-500 text-navy-950 font-bold rounded flex items-center transition-colors"
                >
                  <Plus className="h-4 w-4 mr-2" /> {dict.admin.addProduct}
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 dark:bg-navy-800 text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">
                    <tr>
                      <th className="px-6 py-4">{dict.admin.form.name}</th>
                      <th className="px-6 py-4">{dict.admin.form.price}</th>
                      <th className="px-6 py-4 text-right">
                        {dict.admin.edit}/{dict.admin.delete}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-navy-800">
                    {products.map((product) => (
                      <tr
                        key={product._id}
                        className="hover:bg-gray-50 dark:hover:bg-navy-800/50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <img
                              src={product.image}
                              alt=""
                              className="h-10 w-10 rounded object-cover mr-3 bg-stone-100"
                            />
                            <div className="font-bold text-navy-900 dark:text-white">
                              {product.name}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-gold-600">
                          {product.price
                            ? new Intl.NumberFormat("en-US", {
                                style: "currency",
                                currency: "USD",
                              }).format(product.price)
                            : "---"}
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="text-blue-600 dark:text-blue-400 hover:text-blue-800 p-1"
                          >
                            <Edit2 className="h-5 w-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="text-red-600 dark:text-red-400 hover:text-red-800 p-1"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Edit/Add Modal */}
      {isEditing && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-navy-900 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100 dark:border-navy-800 flex justify-between items-center bg-navy-950 dark:bg-black text-white rounded-t-xl">
              <h3 className="text-xl font-bold">
                {currentProduct._id ? dict.admin.edit : dict.admin.addProduct}
              </h3>
              <button onClick={() => setIsEditing(false)}>
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">
                    {dict.admin.form.name}
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full border dark:border-navy-700 rounded p-2 dark:bg-navy-800 dark:text-white"
                    value={currentProduct.name}
                    onChange={(e) =>
                      setCurrentProduct({
                        ...currentProduct,
                        name: e.target.value,
                      })
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">
                    {dict.admin.form.price}
                  </label>
                  <input
                    type="number"
                    className="w-full border dark:border-navy-700 rounded p-2 dark:bg-navy-800 dark:text-white"
                    value={currentProduct.price}
                    onChange={(e) =>
                      setCurrentProduct({
                        ...currentProduct,
                        price: Number(e.target.value),
                      })
                    }
                  />
                </div>
              </div>

              {/* Image Upload Section */}
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">
                  {dict.admin.form.image}
                </label>
                <div className="flex items-start space-x-4">
                  <div className="w-24 h-24 bg-gray-100 dark:bg-navy-800 rounded-lg flex-shrink-0 border border-gray-200 dark:border-navy-700 overflow-hidden flex items-center justify-center">
                    {currentProduct.image ? (
                      <img
                        src={currentProduct.image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="text-gray-400 h-8 w-8" />
                    )}
                  </div>
                  <div className="flex-1">
                    <label
                      className={`cursor-pointer bg-white dark:bg-navy-800 border border-gray-300 dark:border-navy-600 text-gray-700 dark:text-white font-bold py-2 px-4 rounded hover:bg-gray-50 dark:hover:bg-navy-700 inline-flex items-center shadow-sm ${uploadImageMutation.isPending ? "opacity-50 cursor-not-allowed" : ""}`}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      {uploadImageMutation.isPending
                        ? "Uploading..."
                        : currentProduct.image
                          ? dict.admin.changeImage
                          : dict.admin.uploadImage}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                        disabled={uploadImageMutation.isPending}
                      />
                    </label>
                    {uploadError && (
                      <p className="text-xs text-red-500 mt-2">{uploadError}</p>
                    )}
                    {!uploadError && (
                      <p className="text-xs text-gray-400 mt-2">
                        Recommended: Square JPG or PNG, max 5MB.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-1">
                  {dict.admin.form.desc}
                </label>
                <textarea
                  className="w-full border dark:border-navy-700 rounded p-2 dark:bg-navy-800 dark:text-white"
                  rows={3}
                  value={currentProduct.description}
                  onChange={(e) =>
                    setCurrentProduct({
                      ...currentProduct,
                      description: e.target.value,
                    })
                  }
                ></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-100 dark:border-navy-800">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-navy-800 rounded font-bold"
                >
                  {dict.admin.cancel}
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-navy-900 dark:bg-gold-500 dark:text-navy-950 text-white hover:bg-navy-800 dark:hover:bg-gold-400 rounded font-bold flex items-center"
                >
                  <Save className="h-4 w-4 mr-2" /> {dict.admin.save}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
