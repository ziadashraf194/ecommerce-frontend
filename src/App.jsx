import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { getToken, getUser, logout } from "./services/auth";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AuthPage from "./page/auth";
import HomePage from "./page/Home";
import CollectionsPage from "./page/Collections";
import ProductDetail from "./page/ProductDetail";
import CheckoutPage from "./page/Checkout";
import Account from "./page/Account";
import Admin from "./page/AdminDashboard";
import AdminCategories from "./page/AdminCategories";
import AdminProducts from "./page/AdminProducts";
import AdminOrders from "./page/AdminOrders";
import CartPage from "./page/Cart";



function AppContent() {
  const [user, setUser] = useState(null);
  const [isDark, setIsDark] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const currentUser = getUser();
    if (currentUser) {
      setUser(currentUser);
    }
  }, []);

  const refreshUser = () => {
    const currentUser = getUser();
    setUser(currentUser);
  };

  const handleLogout = () => {
    logout();
    setUser(null);
  };

  const toggleTheme = () => setIsDark(!isDark);

  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <div className={isDark ? "dark" : ""}>
      {!isAdminPage && (
        <Header
          user={user}
          isDark={isDark}
          toggleTheme={toggleTheme}
          onLogout={handleLogout}
        />
      )}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/auth"
          element={<AuthPage onLoginSuccess={refreshUser} />}
        />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/collections/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/account" element={<Account />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!isAdminPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}