import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getToken } from "../services/auth";
import { API_BASE } from "../config";

const CheckoutPage = () => {
  const token = getToken();
  const navigate = useNavigate();

  const [cart, setCart] = useState(null);
  const [loadingCart, setLoadingCart] = useState(true);
  const [errorCart, setErrorCart] = useState(null);

  const [form, setForm] = useState({
    shippingAddress: "",
    city: "",
    phone: "",
    paymentMethod: "cash",
  });
  const [focusedField, setFocusedField] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorSubmit, setErrorSubmit] = useState(null);

  const [orderResult, setOrderResult] = useState(null);

  useEffect(() => {
    if (!token) {
      setErrorCart("Please log in to view checkout.");
      setLoadingCart(false);
      return;
    }
    const fetchCart = async () => {
      try {
        const res = await fetch(`${API_BASE}/cart/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load cart");
        setCart(data.cart);
      } catch (err) {
        setErrorCart(err.message);
      } finally {
        setLoadingCart(false);
      }
    };
    fetchCart();
  }, [token]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFocus = (name) => setFocusedField(name);
  const handleBlur = () => setFocusedField(null);

  const labelClass = (name) =>
    `font-label-sm text-label-sm transition-colors ${
      focusedField === name ? "text-primary" : "text-on-surface-variant"
    }`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      alert("Please log in.");
      navigate("/auth");
      return;
    }
    if (!cart || cart.items.length === 0) {
      alert("Your cart is empty.");
      return;
    }
    setSubmitting(true);
    setErrorSubmit(null);
    try {
      const res = await fetch(`${API_BASE}/order/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          shippingAddress: form.shippingAddress,
          city: form.city,
          phone: form.phone,
          paymentMethod: form.paymentMethod,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Order failed");

      if (form.paymentMethod === "fawry" && data.fawryRefNumber) {
        setOrderResult({
          type: "fawry",
          refNumber: data.fawryRefNumber,
          orderId: data.orderId,
        });
      } else {
        setOrderResult({
          type: "cash",
          orderId: data.orderId,
        });
      }
    } catch (err) {
      setErrorSubmit(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingCart) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background pt-2xl">
        <p className="text-primary font-headline-md">Loading cart...</p>
      </div>
    );
  }
  if (errorCart) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background pt-2xl">
        <p className="text-error font-headline-md">{errorCart}</p>
      </div>
    );
  }
  const isEmpty = !cart || cart.items.length === 0;

  return (
    <main className="pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
      <div className="mb-xl max-w-2xl">
        <div className="flex items-center gap-md">
          <div className="flex items-center gap-sm">
            <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-bold">1</span>
            <span className="font-label-md text-label-md text-primary">Shipping</span>
          </div>
          <div className="h-[1px] w-12 bg-outline-variant"></div>
          <div className="flex items-center gap-sm opacity-50">
            <span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center text-[10px] font-bold">2</span>
            <span className="font-label-md text-label-md">Payment</span>
          </div>
          <div className="h-[1px] w-12 bg-outline-variant"></div>
          <div className="flex items-center gap-sm opacity-50">
            <span className="w-6 h-6 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center text-[10px] font-bold">3</span>
            <span className="font-label-md text-label-md">Confirm</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
        <div className="lg:col-span-7 space-y-xl">
          <section className="space-y-lg">
            <h2 className="font-headline-md text-headline-md tracking-tight">Shipping Information</h2>
            <div className="grid grid-cols-1 gap-lg">
              <div className="space-y-xs">
                <label className={labelClass("shippingAddress")}>ADDRESS</label>
                <input
                  name="shippingAddress"
                  value={form.shippingAddress}
                  onChange={handleChange}
                  onFocus={() => handleFocus("shippingAddress")}
                  onBlur={handleBlur}
                  required
                  placeholder="123 Main Street, Apt 4"
                  className="w-full bg-surface border border-outline-variant/30 rounded-lg px-md py-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all font-body-md"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                <div className="space-y-xs">
                  <label className={labelClass("city")}>CITY</label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    onFocus={() => handleFocus("city")}
                    onBlur={handleBlur}
                    required
                    placeholder="Cairo"
                    className="w-full bg-surface border border-outline-variant/30 rounded-lg px-md py-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all font-body-md"
                  />
                </div>
                <div className="space-y-xs">
                  <label className={labelClass("phone")}>PHONE NUMBER</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    onFocus={() => handleFocus("phone")}
                    onBlur={handleBlur}
                    required
                    placeholder="01012345678"
                    className="w-full bg-surface border border-outline-variant/30 rounded-lg px-md py-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all font-body-md"
                  />
                </div>
              </div>
            </div>
          </section>

          <div className="h-[1px] w-full bg-outline-variant/20"></div>

          <section className="space-y-lg">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-md text-headline-md tracking-tight">Payment Method</h2>
              <span className="material-symbols-outlined text-outline">lock</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-md">
              <button
                type="button"
                onClick={() => setForm({ ...form, paymentMethod: "cash" })}
                className={`flex-1 p-lg border rounded-xl flex flex-col items-center gap-sm transition-all ${
                  form.paymentMethod === "cash"
                    ? "border-primary/20 bg-primary-container/5 text-primary"
                    : "border-outline-variant/30 text-on-surface-variant hover:border-primary/50"
                }`}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  payments
                </span>
                <span className="font-label-md text-label-md">Cash on Delivery</span>
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, paymentMethod: "fawry" })}
                className={`flex-1 p-lg border rounded-xl flex flex-col items-center gap-sm transition-all ${
                  form.paymentMethod === "fawry"
                    ? "border-primary/20 bg-primary-container/5 text-primary"
                    : "border-outline-variant/30 text-on-surface-variant hover:border-primary/50"
                }`}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  account_balance_wallet
                </span>
                <span className="font-label-md text-label-md">Fawry Pay</span>
              </button>
            </div>
          </section>

          <div className="flex flex-wrap gap-lg pt-md">
        
            <div className="flex items-center gap-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-primary text-[18px]">local_shipping</span>
              <span className="font-label-sm text-label-sm">FREE EXPRESS WORLDWIDE</span>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-5 sticky top-32">
          <div className="glass-card border border-outline-variant/20 rounded-2xl p-lg shadow-xl overflow-hidden relative">
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
            <h3 className="font-title-sm text-title-sm mb-lg border-b border-outline-variant/10 pb-md">Order Summary</h3>

            {isEmpty ? (
              <p className="text-on-surface-variant text-center py-4">Your cart is empty.</p>
            ) : (
              <>
                <div className="space-y-lg mb-xl">
                  {cart.items.map((item) => (
                    <div key={item.productSlug} className="flex gap-md items-center">
                      <div className="w-16 h-20 bg-surface-container-high rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          className="w-full h-full object-cover"
                          src={
                            item.product?.images?.length
                              ? `${API_BASE}/${item.product.images[0]}`
                              : "/placeholder.png"
                          }
                          alt={item.product?.name || item.productSlug}
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-label-md text-label-md text-on-surface">
                          {item.product?.name || item.productSlug}
                        </p>
                        <p className="font-label-sm text-label-sm text-on-surface-variant">
                          Qty: {item.quantity} × ${item.price}
                        </p>
                      </div>
                      <span className="font-body-md text-body-md">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="space-y-sm border-t border-outline-variant/10 pt-lg mb-xl">
                  <div className="flex justify-between">
                    <span className="font-body-md text-body-md text-on-surface-variant">Subtotal</span>
                    <span className="font-body-md text-body-md">${cart.totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body-md text-body-md text-on-surface-variant">Express Shipping</span>
                    <span className="font-body-md text-body-md text-primary">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-body-md text-body-md text-on-surface-variant">Estimated Tax</span>
                    <span className="font-body-md text-body-md">${(cart.totalPrice * 0.08).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-md border-t border-outline-variant/10">
                    <span className="font-title-sm text-title-sm">Total</span>
                    <span className="font-title-sm text-title-sm text-primary">
                      ${(cart.totalPrice * 1.08).toFixed(2)}
                    </span>
                  </div>
                </div>
                {errorSubmit && (
                  <p className="text-error text-sm mb-md">{errorSubmit}</p>
                )}
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full bg-primary text-on-primary py-lg rounded-xl font-label-md text-label-md tracking-wider indigo-glow active:scale-95 transition-all disabled:opacity-50"
                >
                  {submitting ? "Processing..." : "COMPLETE PURCHASE"}
                </button>
                <p className="text-center mt-md font-label-sm text-label-sm text-on-surface-variant/70">
                  Securely processed by Stripe &amp; PayPal
                </p>
              </>
            )}
          </div>
        </aside>
      </div>

      {orderResult && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setOrderResult(null)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-xl w-full max-w-md mx-4 shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className={`material-symbols-outlined text-[64px] ${
                orderResult.type === "fawry" ? "text-tertiary" : "text-primary"
              }`}
            >
              {orderResult.type === "fawry" ? "confirmation_number" : "check_circle"}
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface mt-md">
              {orderResult.type === "fawry" ? "Fawry Payment Required" : "Order Placed!"}
            </h2>
            <p className="text-on-surface-variant mt-sm">
              {orderResult.type === "fawry"
                ? "Please use the following reference number at any Fawry machine or app to complete payment."
                : "Your order has been successfully placed. Thank you for shopping with AURA."}
            </p>
            {orderResult.type === "fawry" && orderResult.refNumber && (
              <div className="bg-surface-container rounded-xl px-lg py-md mt-lg text-on-surface font-display-lg text-display-lg-mobile tracking-wider border border-outline-variant/30">
                {orderResult.refNumber}
              </div>
            )}
            <div className="flex gap-md justify-center mt-lg">
              <button
                onClick={() => {
                  setOrderResult(null);
                  navigate("/");
                }}
                className="px-lg py-sm border border-outline-variant/30 rounded-xl text-on-surface-variant font-label-md hover:bg-surface-container transition-all"
              >
                Continue Shopping
              </button>
              {orderResult.type === "fawry" && (
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(orderResult.refNumber);
                    alert("Reference number copied to clipboard.");
                  }}
                  className="px-lg py-sm bg-primary text-on-primary rounded-xl font-label-md hover:shadow-lg transition-all active:scale-95"
                >
                  Copy Code
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default CheckoutPage;