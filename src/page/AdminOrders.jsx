import { useState, useEffect } from "react";
import { getToken } from "../services/auth";
import AdminSidebar from "../components/AdminSidebar";
import { API_BASE } from "../config.jsx";

const AdminOrders = () => {
  const token = getToken();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalOrders, setTotalOrders] = useState(0);

  const [productsMap, setProductsMap] = useState({});
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchProductsMap = async () => {
    try {
      const res = await fetch(`${API_BASE}/product/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.products) {
        const map = {};
        data.products.forEach((product) => {
          map[product.slug] = product.name;
        });
        setProductsMap(map);
      }
    } catch (err) {
      console.error("Failed to fetch products map", err);
    }
  };

  const fetchOrders = async (page = 1) => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/order/admin?page=${page}&limit=10`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load orders");
      setOrders(data.orders || []);
      if (data.pagination) {
        setCurrentPage(data.pagination.currentPage);
        setTotalPages(data.pagination.totalPages);
        setTotalOrders(data.pagination.totalOrders);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductsMap();
    fetchOrders(currentPage);
  }, [currentPage]);

  const updateOrder = async (orderId, updates) => {
    try {
      const res = await fetch(`${API_BASE}/order/${orderId}/admin`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Update failed");
      fetchOrders(currentPage);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleStatusChange = (orderId, newStatus) => {
    updateOrder(orderId, { status: newStatus });
  };

  const handlePaymentStatusChange = (orderId, newPaymentStatus) => {
    updateOrder(orderId, { paymentStatus: newPaymentStatus });
  };

  const openDetail = (order) => {
    setSelectedOrder(order);
  };

  const closeDetail = () => {
    setSelectedOrder(null);
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-primary font-headline-md">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-error font-headline-md">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-background min-h-screen flex">
      <AdminSidebar />

      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-30 glass-panel border-b border-outline-variant/10 px-margin-desktop py-md flex justify-between items-center">
          <h2 className="font-headline-md text-headline-md text-on-surface">Orders</h2>
          <div className="text-body-md text-on-surface-variant">
            Total: {totalOrders} orders
          </div>
        </header>

        <div className="px-margin-desktop py-xl max-w-7xl mx-auto space-y-xl">
          {orders.length === 0 ? (
            <div className="text-center text-on-surface-variant py-2xl">
              No orders found.
            </div>
          ) : (
            <>
              <div className="glass-panel rounded-xl overflow-hidden custom-shadow">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-surface-container-low border-b border-outline-variant/10">
                        <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Order ID</th>
                        <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Customer</th>
                        <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Date</th>
                        <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Total</th>
                        <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Status</th>
                        <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Payment</th>
                        <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Method</th>
                        <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-outline-variant/10">
                      {orders.map((order) => (
                        <tr key={order._id} className="hover:bg-surface-container-lowest/50 transition-colors">
                          <td className="px-lg py-md font-medium text-on-surface">
                            #{order._id.slice(-6).toUpperCase()}
                          </td>
                          <td className="px-lg py-md text-on-surface">{order.userSlug}</td>
                          <td className="px-lg py-md text-on-surface-variant text-body-md">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-lg py-md font-medium text-on-surface">${order.totalPrice}</td>
                          <td className="px-lg py-md">
                            <select
                              value={order.status}
                              onChange={(e) => handleStatusChange(order._id, e.target.value)}
                              className={`text-[12px] font-semibold border rounded-full px-sm py-1 outline-none cursor-pointer ${getStatusBadge(order.status)}`}
                            >
                              <option value="pending">Pending</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                          <td className="px-lg py-md">
                            <select
                              value={order.paymentStatus}
                              onChange={(e) => handlePaymentStatusChange(order._id, e.target.value)}
                              className={`text-[12px] font-semibold border rounded-full px-sm py-1 outline-none cursor-pointer ${getPaymentBadge(order.paymentStatus)}`}
                            >
                              <option value="paid">Paid</option>
                              <option value="unpaid">Unpaid</option>
                            </select>
                          </td>
                          <td className="px-lg py-md font-medium text-on-surface capitalize">
                            {order.paymentMethod}
                          </td>
                          <td className="px-lg py-md">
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
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-md mt-2xl">
                  <button
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary transition-all disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => goToPage(page)}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-label-md font-medium transition-all ${
                        currentPage === page
                          ? "bg-primary text-on-primary"
                          : "text-on-surface-variant hover:bg-surface-container"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary transition-all disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={closeDetail}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-xl w-full max-w-2xl mx-4 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-lg">
              <h3 className="font-title-sm text-title-sm text-on-surface">
                Order #{selectedOrder._id.slice(-6).toUpperCase()}
              </h3>
              <button onClick={closeDetail} className="p-sm rounded-full hover:bg-surface-container transition-colors text-on-surface-variant">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-lg mb-lg">
              <div>
                <p className="text-label-sm text-outline mb-xs">Customer</p>
                <p className="font-medium">{selectedOrder.userSlug}</p>
              </div>
              <div>
                <p className="text-label-sm text-outline mb-xs">Date</p>
                <p>{new Date(selectedOrder.createdAt).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-label-sm text-outline mb-xs">Status</p>
                <span className={`inline-block px-sm py-1 rounded-full text-[12px] font-semibold border ${getStatusBadge(selectedOrder.status)}`}>
                  {selectedOrder.status}
                </span>
              </div>
              <div>
                <p className="text-label-sm text-outline mb-xs">Payment</p>
                <span className={`inline-block px-sm py-1 rounded-full text-[12px] font-semibold border ${getPaymentBadge(selectedOrder.paymentStatus)}`}>
                  {selectedOrder.paymentStatus}
                </span>
              </div>
              <div>
                <p className="text-label-sm text-outline mb-xs">Payment Method</p>
                <p className="font-medium capitalize">{selectedOrder.paymentMethod}</p>
              </div>
            </div>

            <div className="mb-lg">
              <p className="text-label-sm text-outline mb-sm">Shipping Address</p>
              <div className="bg-surface-container rounded-xl p-md space-y-xs">
                <p className="font-medium">{selectedOrder.address.shippingAddress}</p>
                <p className="text-on-surface-variant">{selectedOrder.address.city}</p>
                <p className="text-on-surface-variant">{selectedOrder.address.phone}</p>
              </div>
            </div>

            <div className="mb-lg">
              <p className="text-label-sm text-outline mb-sm">Items</p>
              <div className="space-y-md">
                {selectedOrder.items.map((item, idx) => {
                  const productName = productsMap[item.productSlug] || item.productSlug;
                  return (
                    <div key={idx} className="flex justify-between items-center bg-surface-container p-md rounded-xl">
                      <div>
                        <p className="font-medium">{productName}</p>
                        <p className="text-body-sm text-on-surface-variant">
                          Qty: {item.quantity} × ${item.price}
                        </p>
                      </div>
                      <p className="font-medium">${item.quantity * item.price}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-outline-variant/10 pt-lg flex justify-between">
              <span className="font-title-sm">Total</span>
              <span className="font-title-sm text-primary">${selectedOrder.totalPrice}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;