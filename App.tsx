import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Header, Footer } from "./components/Layout";
import { Home } from "./pages/Home";
import { Catalog } from "./pages/Catalog";
import { Contact } from "./pages/Contact";
import { Auth } from "./pages/Auth";
import { Admin } from "./pages/Admin";
import { ProductModal } from "./components/ProductComponents";
import { ViewState, Product, User, Theme } from "./types";
import { translations } from "./translations";
import { MessageCircle } from "lucide-react";
import { useProducts, useAddProduct, useUpdateProduct, useDeleteProduct } from "./hooks";

// Protected Route Component
const ProtectedAdminRoute: React.FC<{
  user: User | null;
  isLoading: boolean;
  element: React.ReactElement;
}> = ({ user, isLoading, element }) => {
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-navy-950">
        Loading...
      </div>
    );
  }
  if (!user?.isAdmin) {
    return <Navigate to="/" replace />;
  }
  return element;
};

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentView, setCurrentView] = useState<ViewState>("HOME");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme");
    return (saved === "dark" ? "dark" : "light") as Theme;
  });
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // TanStack Query hooks
  const { data: products = [], isLoading: productsLoading, error: productsError } = useProducts();
  const addProductMutation = useAddProduct();
  const updateProductMutation = useUpdateProduct();
  const deleteProductMutation = useDeleteProduct();

  // Restore user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Error parsing stored user:", error);
        localStorage.removeItem("user");
      }
    }
    setIsLoading(false);
  }, []);

  const dict = translations.ar;

  // Set RTL for Arabic
  useEffect(() => {
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  }, []);

  // Handle Theme
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // Auth Logic
  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
    if (newUser.isAdmin) {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/");
  };

  // Admin Logic with TanStack Query mutations
  const handleAddProduct = async (product: Omit<Product, "_id">) => {
    try {
      await addProductMutation.mutateAsync({ product, token: user?.token || "" });
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Failed to add product. Please try again.");
    }
  };

  const handleUpdateProduct = async (updatedProduct: Product) => {
    try {
      await updateProductMutation.mutateAsync({ product: updatedProduct, token: user?.token || "" });
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Failed to update product. Please try again.");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      await deleteProductMutation.mutateAsync({ id, token: user?.token || "" });
    } catch (error) {
      console.error("Error deleting product:", error);
      alert("Failed to delete product. Please try again.");
    }
  };

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const renderView = () => {
    return (
      <Routes>
        <Route
          path="/"
          element={
            <Home
              products={products}
              onNavigate={navigate}
              onViewDetails={setSelectedProduct}
              dict={dict}
            />
          }
        />
        <Route
          path="/catalog"
          element={
            <Catalog
              products={products}
              onViewDetails={setSelectedProduct}
              dict={dict}
            />
          }
        />
        <Route path="/contact" element={<Contact dict={dict} />} />
        <Route
          path="/login"
          element={
            <Auth
              onLogin={handleLogin}
              view={"LOGIN"}
              onChangeView={setCurrentView}
              dict={dict}
            />
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute
              user={user}
              isLoading={isLoading}
              element={
                <Admin
                  products={products}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                  onLogout={handleLogout}
                  dict={dict}
                />
              }
            />
          }
        />
      </Routes>
    );
  };

  return (
    <div
      className={`min-h-screen flex flex-col font-sans bg-white dark:bg-navy-950 transition-colors duration-300`}
    >
      <Header
        currentView={currentView}
        onChangeView={setCurrentView}
        theme={theme}
        onToggleTheme={toggleTheme}
        user={user}
        onLogout={handleLogout}
        dict={dict}
      />

      <main className="flex-grow">{renderView()}</main>

      <Footer dict={dict} />

      {/* Product Details Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        dict={dict}
      />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/96103311820"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 left-8 z-40 bg-[#25D366] text-white p-3.5 rounded-full shadow-2xl transition-transform hover:scale-110 flex items-center justify-center"
        aria-label="WhatsApp"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
};

const App: React.FC = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000, // 5 minutes
        gcTime: 10 * 60 * 1000, // 10 minutes
        refetchOnWindowFocus: true,
        refetchOnReconnect: true,
        retry: 3,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      },
      mutations: {
        retry: 1,
      },
    },
  });

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppContent />
      </Router>
    </QueryClientProvider>
  );
};

export default App;
