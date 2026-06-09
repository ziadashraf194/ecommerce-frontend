import { useState, useEffect, useRef } from "react";
import AdminSidebar from "../components/AdminSidebar";
import { getToken } from "../services/auth";
import { API_BASE } from "../config.jsx";

const AdminDashboard = () => {
  const token = getToken();

  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [orderError, setOrderError] = useState(null);

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderDetail, setOrderDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const fetchRecentOrders = async () => {
    try {
      setLoadingOrders(true);
      const res = await fetch(`${API_BASE}/order/admin?page=1&limit=5`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load orders");
      setOrders(data.orders || []);
    } catch (err) {
      setOrderError(err.message);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    fetchRecentOrders();
  }, []);

  const openDetail = async (order) => {
    setSelectedOrder(order);
    setDetailLoading(true);
    try {
      const res = await fetch(`${API_BASE}/order/${order._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load order details");
      setOrderDetail(data.order);
    } catch (err) {
      alert(err.message);
      setOrderDetail(null);
    } finally {
      setDetailLoading(false);
    }
  };

  const closeDetail = () => {
    setSelectedOrder(null);
    setOrderDetail(null);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "pending": return "bg-amber-50 text-amber-700 border-amber-200";
      case "processing": return "bg-blue-50 text-blue-700 border-blue-200";
      case "shipped": return "bg-indigo-50 text-indigo-700 border-indigo-200";
      case "delivered": return "bg-green-50 text-green-700 border-green-200";
      case "cancelled": return "bg-red-50 text-red-700 border-red-200";
      default: return "bg-surface text-on-surface-variant border-outline-variant/30";
    }
  };

  const getPaymentBadge = (status) => {
    switch (status) {
      case "paid": return "bg-green-50 text-green-700 border-green-200";
      case "unpaid": return "bg-amber-50 text-amber-700 border-amber-200";
      default: return "bg-surface text-on-surface-variant border-outline-variant/30";
    }
  };

  const [searchActive, setSearchActive] = useState(false);
  const [adminName, setAdminName] = useState("Admin");
  const searchWrapperRef = useRef(null);

  useEffect(() => {
    try {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        const name = `${user.firstName || ''} ${user.lastName || ''}`.trim();
        if (name) setAdminName(name);
        else if (user.slug) setAdminName(user.slug);
      }
    } catch (e) {
      console.error('Failed to parse user from localStorage', e);
    }
  }, []);

  const handleSearchFocus = () => setSearchActive(true);
  const handleSearchBlur = () => setSearchActive(false);

  const handleRowMouseEnter = (e) => {
    e.currentTarget.style.transform = "scale(1.002)";
    e.currentTarget.style.zIndex = "10";
  };
  const handleRowMouseLeave = (e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.zIndex = "1";
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex overflow-hidden">
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto relative">
        <header className="sticky top-0 z-30 glass-panel border-b border-outline-variant/10 px-margin-desktop py-md flex justify-between items-center">
          <h2 className="font-headline-md text-headline-md text-on-surface">Dashboard</h2>
          <div className="flex items-center gap-lg">
            <div
              ref={searchWrapperRef}
              className={`relative transition-transform duration-300 ${searchActive ? "scale-105" : ""}`}
            >
              <span className="absolute left-md top-1/2 -translate-y-1/2 material-symbols-outlined text-outline">search</span>
              <input
                className="bg-surface-container-low border border-outline-variant/30 rounded-full pl-xl pr-lg py-xs w-64 text-body-md focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                placeholder="Search orders..."
                type="text"
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
              />
            </div>
            <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
            </button>
          </div>
        </header>

        <div className="px-margin-desktop py-xl max-w-7xl mx-auto space-y-xl">
          <section className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <div className="glass-panel p-lg rounded-xl custom-shadow transition-transform hover:-translate-y-1 duration-300">
              <div className="flex justify-between items-start mb-md">
                <div className="p-sm bg-primary/10 rounded-lg text-primary">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <span className="text-xs font-semibold text-primary bg-primary/10 px-sm py-0.5 rounded-full">+12.5%</span>
              </div>
              <p className="text-on-surface-variant font-label-md text-label-md">Total Sales</p>
              <h3 className="text-headline-md font-display-lg mt-xs">$128,430.00</h3>
              <p className="text-[12px] text-outline mt-sm">Vs last month $114,160</p>
            </div>

            <div className="glass-panel p-lg rounded-xl custom-shadow transition-transform hover:-translate-y-1 duration-300">
              <div className="flex justify-between items-start mb-md">
                <div className="p-sm bg-secondary/10 rounded-lg text-secondary">
                  <span className="material-symbols-outlined">shopping_cart</span>
                </div>
                <span className="text-xs font-semibold text-secondary bg-secondary/10 px-sm py-0.5 rounded-full">Active</span>
              </div>
              <p className="text-on-surface-variant font-label-md text-label-md">Active Orders</p>
              <h3 className="text-headline-md font-display-lg mt-xs">1,240</h3>
              <p className="text-[12px] text-outline mt-sm">24 processing now</p>
            </div>

            <div className="glass-panel p-lg rounded-xl custom-shadow transition-transform hover:-translate-y-1 duration-300">
              <div className="flex justify-between items-start mb-md">
                <div className="p-sm bg-tertiary-container/10 rounded-lg text-tertiary-container">
                  <span className="material-symbols-outlined">person_add</span>
                </div>
                <span className="text-xs font-semibold text-tertiary-container bg-tertiary-container/10 px-sm py-0.5 rounded-full">+3.2%</span>
              </div>
              <p className="text-on-surface-variant font-label-md text-label-md">New Customers</p>
              <h3 className="text-headline-md font-display-lg mt-xs">842</h3>
              <p className="text-[12px] text-outline mt-sm">Last 30 days period</p>
            </div>
          </section>

          <section className="space-y-lg">
            <div className="flex items-center justify-between">
              <h4 className="font-title-sm text-title-sm text-on-surface">Recent Orders</h4>
              <a href="/admin/orders" className="text-primary font-label-md text-label-md hover:underline">
                View all orders
              </a>
            </div>
            <div className="glass-panel rounded-xl overflow-hidden custom-shadow">
              {loadingOrders ? (
                <div className="p-xl text-center text-primary">Loading recent orders...</div>
              ) : orderError ? (
                <div className="p-xl text-center text-error">{orderError}</div>
              ) : orders.length === 0 ? (
                <div className="p-xl text-center text-on-surface-variant">No orders yet.</div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-surface-container-low border-b border-outline-variant/10">
                          <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Order ID</th>
                          <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Customer</th>
                          <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Date</th>
                          <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Status</th>
                          <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Total</th>
                          <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/10">
                        {orders.map((order) => (
                          <tr
                            key={order._id}
                            className="hover:bg-surface-container-lowest/50 transition-colors"
                            onMouseEnter={handleRowMouseEnter}
                            onMouseLeave={handleRowMouseLeave}
                          >
                            <td className="px-lg py-md font-medium text-on-surface">
                              #{order._id.slice(-6).toUpperCase()}
                            </td>
                            <td className="px-lg py-md">
                              <div className="flex items-center gap-md">
                                <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center text-[10px] font-bold">
                                  {order.userSlug?.charAt(0).toUpperCase() || "U"}
                                </div>
                                <span className="text-body-md font-body-md text-on-surface">{order.userSlug}</span>
                              </div>
                            </td>
                            <td className="px-lg py-md text-on-surface-variant text-body-md">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-lg py-md">
                              <span className={`inline-flex items-center px-sm py-1 rounded-full text-[12px] font-semibold border ${getStatusBadge(order.status)}`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-lg py-md font-medium text-on-surface">${order.totalPrice}</td>
                            <td className="px-lg py-md text-right">
                              <button
                                onClick={() => openDetail(order)}
                                className="text-primary font-label-md hover:underline"
                              >
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="px-lg py-md bg-surface-container-low/50 flex items-center justify-between border-t border-outline-variant/10">
                    <span className="text-label-md text-outline">
                      Showing {orders.length} most recent orders
                    </span>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>

        {selectedOrder && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={closeDetail}
          >
            <div
              className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-xl w-full max-w-2xl mx-4 shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {detailLoading ? (
                <div className="text-center py-xl text-primary">Loading details...</div>
              ) : orderDetail ? (
                <>
                  <div className="flex justify-between items-center mb-lg">
                    <h3 className="font-title-sm text-title-sm text-on-surface">
                      Order #{orderDetail._id.slice(-6).toUpperCase()}
                    </h3>
                    <button onClick={closeDetail} className="p-sm rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-lg mb-lg">
                    <div>
                      <p className="text-label-sm text-outline mb-xs">Customer</p>
                      <p className="font-medium">{orderDetail.userSlug}</p>
                    </div>
                    <div>
                      <p className="text-label-sm text-outline mb-xs">Date</p>
                      <p>{new Date(orderDetail.createdAt).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-label-sm text-outline mb-xs">Status</p>
                      <span className={`inline-block px-sm py-1 rounded-full text-[12px] font-semibold border ${getStatusBadge(orderDetail.status)}`}>
                        {orderDetail.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-label-sm text-outline mb-xs">Payment</p>
                      <span className={`inline-block px-sm py-1 rounded-full text-[12px] font-semibold border ${getPaymentBadge(orderDetail.paymentStatus)}`}>
                        {orderDetail.paymentStatus}
                      </span>
                    </div>
                  </div>

                  <div className="mb-lg">
                    <p className="text-label-sm text-outline mb-sm">Shipping Address</p>
                    <div className="bg-surface-container rounded-xl p-md space-y-xs">
                      <p className="font-medium">{orderDetail.address.shippingAddress}</p>
                      <p className="text-on-surface-variant">{orderDetail.address.city}</p>
                      <p className="text-on-surface-variant">{orderDetail.address.phone}</p>
                    </div>
                  </div>

                  <div className="mb-lg">
                    <p className="text-label-sm text-outline mb-sm">Items</p>
                    <div className="space-y-md">
                      {orderDetail.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center bg-surface-container p-md rounded-xl">
                          <div>
                            <p className="font-medium">
                              {item.product ? item.product.name : item.productSlug}
                            </p>
                            <p className="text-body-sm text-on-surface-variant">
                              Qty: {item.quantity} × ${item.price}
                            </p>
                          </div>
                          <p className="font-medium">${item.quantity * item.price}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-outline-variant/10 pt-lg flex justify-between">
                    <span className="font-title-sm">Total</span>
                    <span className="font-title-sm text-primary">${orderDetail.totalPrice}</span>
                  </div>
                </>
              ) : (
                <div className="text-center py-xl text-error">Failed to load order details.</div>
              )}
            </div>
          </div>
        )}

        <footer className="w-full mt-xl flex flex-col md:flex-row justify-between items-center px-margin-desktop py-2xl gap-lg border-t border-outline-variant/20 bg-surface-container-lowest">
          <h1 className="font-display-lg text-display-lg tracking-tighter text-on-surface">AURA</h1>
          <p className="font-label-md text-label-md text-on-surface-variant">© 2024 AURA Minimalist Est. All rights reserved.</p>
          <div className="flex gap-xl">
            <a className="text-on-surface-variant hover:text-primary transition-all font-label-md text-label-md" href="#">Privacy Policy</a>
            <a className="text-on-surface-variant hover:text-primary transition-all font-label-md text-label-md" href="#">Terms of Service</a>
            <a className="text-on-surface-variant hover:text-primary transition-all font-label-md text-label-md" href="#">Contact</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default AdminDashboard;