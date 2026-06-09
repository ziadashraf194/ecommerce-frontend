import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { getToken } from "../services/auth";
import { API_BASE } from "../config";

const CartPage = ({ onCartUpdate }) => {
  const token = getToken();

  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updatingItems, setUpdatingItems] = useState(new Set());

  const fetchCart = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/cart/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load cart");
      setCart(data.cart);
      if (onCartUpdate && data.cart) {
        onCartUpdate(data.cart.totalItems);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [token, onCartUpdate]);

  useEffect(() => {
    if (!token) {
      setError("Please log in to view your cart.");
      setLoading(false);
      return;
    }
    fetchCart();
  }, [fetchCart, token]);

  const increaseQuantity = async (productSlug) => {
    if (updatingItems.has(productSlug)) return;
    setUpdatingItems((prev) => new Set(prev).add(productSlug));
    try {
      const res = await fetch(`${API_BASE}/cart/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productSlug, quantity: 1 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update");
      await fetchCart();
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingItems((prev) => {
        const next = new Set(prev);
        next.delete(productSlug);
        return next;
      });
    }
  };

  const decreaseQuantity = async (productSlug) => {
    if (updatingItems.has(productSlug)) return;
    setUpdatingItems((prev) => new Set(prev).add(productSlug));
    try {
      const res = await fetch(`${API_BASE}/cart/`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productSlug, quantity: 1 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to update");
      await fetchCart();
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingItems((prev) => {
        const next = new Set(prev);
        next.delete(productSlug);
        return next;
      });
    }
  };

  const removeProductCompletely = async (productSlug, currentQuantity) => {
    if (updatingItems.has(productSlug)) return;
    setUpdatingItems((prev) => new Set(prev).add(productSlug));
    try {
      const res = await fetch(`${API_BASE}/cart/`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productSlug, quantity: currentQuantity }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to remove");
      await fetchCart();
    } catch (err) {
      alert(err.message);
    } finally {
      setUpdatingItems((prev) => {
        const next = new Set(prev);
        next.delete(productSlug);
        return next;
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background pt-2xl">
        <p className="text-primary font-headline-md">Loading cart...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background pt-2xl">
        <p className="text-error font-headline-md">{error}</p>
      </div>
    );
  }

  const isEmpty = !cart || cart.items.length === 0;

  return (
    <main className="min-h-screen bg-background pt-2xl pb-2xl px-margin-mobile md:px-margin-desktop pt-20">
      <div className="max-w-5xl mx-auto">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-xl pt-10">
          Your Cart
        </h1>

        {isEmpty ? (
          <div className="text-center py-2xl">
            <span className="material-symbols-outlined text-[64px] text-outline mb-md">shopping_cart</span>
            <p className="text-on-surface-variant font-body-lg mb-lg">Your cart is empty.</p>
            <Link
              to="/"
              className="bg-primary text-on-primary px-xl py-md rounded-lg font-label-md hover:shadow-lg transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-xl">
            <div className="lg:col-span-2 space-y-md">
              {cart.items.map((item) => {
                const isUpdating = updatingItems.has(item.productSlug);
                return (
                  <div
                    key={item.productSlug}
                    className="glass-card rounded-xl p-md md:p-lg flex flex-wrap items-center gap-md"
                  >
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-surface-container flex-shrink-0">
                      <img
                        src={
                          item.product?.images?.length
                            ? `${API_BASE}/${item.product.images[0]}`
                            : "/placeholder.png"
                        }
                        alt={item.product?.name || item.productSlug}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-[150px]">
                      <h3 className="font-title-sm text-title-sm text-on-surface">
                        {item.product?.name || item.productSlug}
                      </h3>
                      <p className="text-primary font-label-md text-label-md mt-xs">${item.price}</p>
                    </div>

                    <div className="flex items-center gap-sm md:gap-md ml-auto">
                      <div className="flex items-center gap-sm">
                        <button
                          onClick={() => decreaseQuantity(item.productSlug)}
                          disabled={isUpdating || item.quantity <= 1}
                          className="w-8 h-8 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-surface-container transition-colors disabled:opacity-50"
                        >
                          <span className="material-symbols-outlined text-[18px]">remove</span>
                        </button>
                        <span className="font-label-md text-label-md w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => increaseQuantity(item.productSlug)}
                          disabled={isUpdating}
                          className="w-8 h-8 rounded-full border border-outline-variant/30 flex items-center justify-center hover:bg-surface-container transition-colors disabled:opacity-50"
                        >
                          <span className="material-symbols-outlined text-[18px]">add</span>
                        </button>
                      </div>
                      <span className="font-medium text-on-surface whitespace-nowrap">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      <button
                        onClick={() => removeProductCompletely(item.productSlug, item.quantity)}
                        disabled={isUpdating}
                        className="p-sm rounded-full hover:bg-error-container/20 text-error transition-colors disabled:opacity-50"
                        title="Remove item completely"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-1">
              <div className="glass-card rounded-xl p-lg sticky top-28">
                <h3 className="font-title-sm text-title-sm text-on-surface mb-lg">Order Summary</h3>
                <div className="space-y-sm mb-xl">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Subtotal</span>
                    <span className="font-medium">${cart.totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Shipping</span>
                    <span className="text-primary">Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Items</span>
                    <span className="font-medium">{cart.totalItems}</span>
                  </div>
                </div>
                <div className="border-t border-outline-variant/10 pt-lg mb-xl">
                  <div className="flex justify-between">
                    <span className="font-title-sm">Total</span>
                    <span className="font-title-sm text-primary">${cart.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
                <Link
                  to="/checkout"
                  className="w-full bg-primary text-on-primary py-md rounded-lg font-label-md text-label-md hover:shadow-lg transition-all flex items-center justify-center gap-sm"
                >
                  <span className="material-symbols-outlined">shopping_cart</span>
                  Proceed to Checkout
                </Link>
                <Link
                  to="/"
                  className="w-full mt-md text-center block text-primary font-label-md hover:underline"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default CartPage;