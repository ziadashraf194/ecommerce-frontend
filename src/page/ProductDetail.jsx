import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getToken } from "../services/auth";
import { API_BASE } from "../config";

const ProductDetail = () => {
  const { id: slug } = useParams();
  const token = getToken();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const [currentImage, setCurrentImage] = useState(null);
  const [cartState, setCartState] = useState("idle"); 

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE}/product/${slug}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to load product");
        setProduct(data.product);
        if (data.product.images?.length) {
          setCurrentImage(`${API_BASE}/${data.product.images[0]}`);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    if (slug) fetchProduct();
  }, [slug]);

  useEffect(() => {
    const fetchRelated = async () => {
      if (!product?.category) return;
      try {
        const res = await fetch(`${API_BASE}/product/?category=${product.category}&limit=4`);
        const data = await res.json();
        if (res.ok && data.products) {
          const others = data.products.filter(p => p.slug !== slug);
          setRelatedProducts(others.slice(0, 4));
        }
      } catch (err) {
        console.error("Failed to load related products", err);
      }
    };
    fetchRelated();
  }, [product, slug]);

  const handleThumbnailClick = (imgPath) => {
    setCurrentImage(`${API_BASE}/${imgPath}`);
  };

  const handleAddToBag = async () => {
    if (!token) {
      alert("Please log in to add items to cart.");
      return;
    }
    if (cartState !== "idle") return;
    setCartState("loading");
    try {
      const res = await fetch(`${API_BASE}/cart/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productSlug: product.slug, quantity: 1 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add");
      setCartState("added");
      setTimeout(() => setCartState("idle"), 2000);
    } catch (err) {
      alert(err.message);
      setCartState("idle");
    }
  };

  const handleBuyNow = async () => {
    if (!token) {
      alert("Please log in to complete purchase.");
      navigate("/auth");
      return;
    }
    if (cartState !== "idle") return;
    setCartState("loading");
    try {
      const res = await fetch(`${API_BASE}/cart/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productSlug: product.slug, quantity: 1 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to add to cart");
      navigate("/cart");
    } catch (err) {
      alert(err.message);
      setCartState("idle");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background pt-2xl">
        <p className="text-primary font-headline-md">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background pt-2xl gap-md">
        <p className="text-error font-headline-md">{error || "Product not found"}</p>
        <Link to="/collections" className="text-primary font-label-md hover:underline">Back to collections</Link>
      </div>
    );
  }

  const thumbnails = product.images || [];
  const mainImage = currentImage || (thumbnails.length ? `${API_BASE}/${thumbnails[0]}` : "/placeholder.png");

  return (
    <main className="pt-2xl pb-2xl max-w-7xl mx-auto px-margin-mobile md:px-gutter mt-xl">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-xl">
        <div className="md:col-span-7 space-y-md">
          <div className="rounded-xl overflow-hidden bg-surface-container-low product-shadow group relative">
            <img
              alt={product.name}
              className="w-full h-[400px] md:h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
              src={mainImage}
            />
            {product.stock < 5 && product.stock > 0 && (
              <div className="absolute bottom-md left-md bg-surface/70 backdrop-blur-md px-md py-sm rounded-full text-label-sm uppercase tracking-widest text-on-surface">
                Only {product.stock} left
              </div>
            )}
          </div>
          {thumbnails.length > 1 && (
            <div className="grid grid-cols-3 gap-md">
              {thumbnails.map((img, index) => (
                <div
                  key={index}
                  className={`rounded-lg overflow-hidden h-24 md:h-40 bg-surface-container-low border-2 cursor-pointer transition-all ${
                    currentImage === `${API_BASE}/${img}` ? "border-primary" : "border-outline-variant/20 hover:border-primary"
                  }`}
                  onClick={() => handleThumbnailClick(img)}
                >
                  <img
                    alt={`${product.name} - ${index + 1}`}
                    className="w-full h-full object-cover"
                    src={`${API_BASE}/${img}`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="md:col-span-5 flex flex-col gap-lg">
          <nav className="flex gap-xs text-label-sm text-outline uppercase tracking-wider">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span>/</span>
            <Link to="/collections" className="hover:text-primary transition-colors">Collections</Link>
            <span>/</span>
            <span className="text-on-surface font-semibold">{product.name}</span>
          </nav>

          <div className="space-y-sm">
            <h1 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-surface">{product.name}</h1>
            <div className="flex items-center gap-md">
              <p className="font-headline-md text-primary">${product.price}</p>
              <div className="h-4 w-[1px] bg-outline-variant/30"></div>
              <span className={`font-label-md ${product.stock > 0 ? "text-green-600" : "text-error"}`}>
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </div>

          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            {product.description}
          </p>

          {product.colors && product.colors.length > 0 && (
            <div className="space-y-sm">
              <label className="font-label-md text-on-surface uppercase tracking-widest">Select Finish</label>
              <div className="flex gap-md">
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    className="w-10 h-10 rounded-full border-2 border-transparent hover:border-outline-variant transition-transform active:scale-95"
                    style={{ backgroundColor: color }}
                    title={color}
                  ></button>
                ))}
              </div>
            </div>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <div className="space-y-sm">
              <div className="flex justify-between">
                <label className="font-label-md text-on-surface uppercase tracking-widest">Size</label>
                <button className="font-label-sm text-primary hover:underline transition-all">Size Guide</button>
              </div>
              <div className="grid grid-cols-2 gap-md">
                {product.sizes.map((size) => (
                  <button key={size} className="py-md border border-outline-variant/30 hover:border-primary text-on-surface-variant font-label-md rounded-lg transition-all active:scale-95">
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-md pt-lg">
            <button
              onClick={handleAddToBag}
              disabled={cartState !== "idle" || product.stock === 0}
              className={`w-full py-lg text-on-primary font-label-md text-body-md rounded-xl transition-all flex items-center justify-center gap-md ${
                cartState === "added"
                  ? "bg-tertiary-container"
                  : product.stock === 0
                  ? "bg-outline cursor-not-allowed"
                  : "bg-primary hover:shadow-lg hover:-translate-y-1"
              }`}
            >
              {cartState === "loading" && (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  Adding...
                </>
              )}
              {cartState === "added" && (
                <>
                  <span className="material-symbols-outlined">check_circle</span>
                  Added to Bag
                </>
              )}
              {cartState === "idle" && (
                <>
                  <span className="material-symbols-outlined">shopping_bag</span>
                  {product.stock === 0 ? "Out of Stock" : "Add to Bag"}
                </>
              )}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={cartState !== "idle" || product.stock === 0}
              className="w-full py-lg bg-primary text-on-primary font-label-md text-body-md rounded-xl hover:shadow-lg hover:-translate-y-1 transition-all flex items-center justify-center gap-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="material-symbols-outlined">bolt</span>
              Buy Now
            </button>
          </div>

          <div className="mt-xl border-t border-outline-variant/20">
            <details className="group py-md border-b border-outline-variant/20">
              <summary className="flex justify-between items-center cursor-pointer list-none font-label-md text-on-surface uppercase tracking-widest">
                Product Specifications
                <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <div className="pt-md text-body-md text-on-surface-variant leading-relaxed">
                <ul className="space-y-xs">
                  {product.specifications ? (
                    product.specifications.map((spec, i) => <li key={i}>• {spec}</li>)
                  ) : (
                    <>
                      <li>• Premium Quality Material</li>
                      <li>• Designed for Durability</li>
                      <li>• Minimalist Aesthetic</li>
                    </>
                  )}
                </ul>
              </div>
            </details>
            <details className="group py-md border-b border-outline-variant/20">
              <summary className="flex justify-between items-center cursor-pointer list-none font-label-md text-on-surface uppercase tracking-widest">
                Shipping &amp; Returns
                <span className="material-symbols-outlined group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <div className="pt-md text-body-md text-on-surface-variant">
                Free global shipping on all orders over $200. Hassle-free 30-day returns in original packaging.
              </div>
            </details>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-2xl space-y-lg">
          <h2 className="font-display-lg text-headline-md text-on-surface">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-lg">
            {relatedProducts.map((relProduct) => (
              <Link
                to={`/collections/${relProduct.slug}`}
                key={relProduct._id}
                className="glass-panel rounded-xl p-md group cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="rounded-lg overflow-hidden bg-surface-container mb-md h-32 md:h-48">
                  <img
                    alt={relProduct.name}
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    src={relProduct.images?.length ? `${API_BASE}/${relProduct.images[0]}` : "/placeholder.png"}
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-label-md text-on-surface">{relProduct.name}</p>
                    <p className="font-body-md text-on-surface-variant">${relProduct.price}</p>
                  </div>
                  <button className="material-symbols-outlined text-outline hover:text-primary transition-colors" aria-label="Add to cart"
                    onClick={(e) => e.preventDefault()}
                  >
                    add_circle
                  </button>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetail;