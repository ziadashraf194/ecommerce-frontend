import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { getToken } from "../services/auth";
import { API_BASE } from "../config";

const CollectionsPage = () => {
  const token = getToken();

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);

  const [toast, setToast] = useState(null);
  const [addingSlug, setAddingSlug] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_BASE}/Category/`);
        const data = await res.json();
        if (res.ok && data.categories) setCategories(data.categories);
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    };
    fetchCategories();
  }, []);

  const fetchProducts = useCallback(async (page) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.append("page", page);
      params.append("limit", 9);
      if (searchTerm) params.append("search", searchTerm);
      if (selectedCategory) params.append("category", selectedCategory);
      if (minPrice) params.append("minPrice", minPrice);
      if (maxPrice) params.append("maxPrice", maxPrice);

      const res = await fetch(`${API_BASE}/product/?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load products");

      setProducts(data.products || []);
      if (data.meta) {
        setTotalPages(data.meta.totalPages);
        setTotalProducts(data.meta.totalResults);
      } else if (data.pagination) {
        setTotalPages(data.pagination.totalPages);
        setTotalProducts(data.pagination.totalOrders || data.pagination.totalProducts || 0);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedCategory, minPrice, maxPrice]);

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage, fetchProducts]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, minPrice, maxPrice]);

  const handleAddToCart = async (productSlug) => {
    if (!token) {
      setToast({ type: "error", message: "Please log in to add items." });
      setTimeout(() => setToast(null), 3000);
      return;
    }
    setAddingSlug(productSlug);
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
      if (!res.ok) throw new Error(data.message || "Failed to add");
      setToast({ type: "success", message: "Added to cart!" });
    } catch (err) {
      setToast({ type: "error", message: err.message });
    } finally {
      setAddingSlug(null);
      setTimeout(() => setToast(null), 3000);
    }
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background pt-2xl">
        <p className="text-primary font-headline-md">Loading products...</p>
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

  return (
    <main className="pt-24 pb-2xl max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-md mb-xl">
        <nav className="flex items-center gap-xs font-label-md text-label-md text-on-surface-variant">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="material-symbols-outlined icon-sm">chevron_right</span>
          <Link to="/collections" className="hover:text-primary transition-colors">Collections</Link>
          {selectedCategory && (
            <>
              <span className="material-symbols-outlined icon-sm">chevron_right</span>
              <span className="text-on-surface font-semibold">{selectedCategory}</span>
            </>
          )}
        </nav>
        <div className="flex items-center gap-lg">
          <div className="text-on-surface-variant font-label-md">
            {totalProducts} products found
          </div>
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="lg:hidden p-sm border border-outline-variant/30 rounded-xl text-on-surface-variant hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined">tune</span> Filters
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-xl">
        <aside
          className={`${
            mobileFilterOpen ? "block" : "hidden lg:block"
          } w-full lg:w-56 flex-shrink-0 space-y-xl sidebar-scroll lg:sticky lg:top-28 lg:max-h-[calc(100vh-140px)] overflow-y-auto`}
        >
          <div className="space-y-md">
            <h3 className="font-title-sm text-title-sm text-on-surface flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary">search</span>
              Search
            </h3>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-md py-sm text-body-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            />
          </div>

          <div className="space-y-md">
            <h3 className="font-title-sm text-title-sm text-on-surface flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary">category</span>
              Categories
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedCategory("")}
                className={`w-full text-left py-sm px-md rounded-lg transition-all ${
                  !selectedCategory ? "text-primary bg-primary/5 font-medium shadow-sm" : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat._id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`w-full text-left py-sm px-md rounded-lg transition-all ${
                    selectedCategory === cat.slug ? "text-primary bg-primary/5 font-medium shadow-sm" : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-md">
            <h3 className="font-title-sm text-title-sm text-on-surface flex items-center gap-sm">
              <span className="material-symbols-outlined text-primary">payments</span>
              Price Range
            </h3>
            <div className="flex gap-sm">
              <input
                type="number"
                placeholder="Min"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-md py-sm text-body-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              />
              <input
                type="number"
                placeholder="Max"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-md py-sm text-body-md focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
              />
            </div>
          </div>
        </aside>

        <section className="flex-grow">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-lg">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onAddToCart={() => handleAddToCart(product.slug)}
                adding={addingSlug === product.slug}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-2xl flex items-center justify-center gap-md">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary transition-all disabled:opacity-50"
              >
                <span className="material-symbols-outlined icon-sm">chevron_left</span>
              </button>
              <div className="flex items-center gap-sm">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => goToPage(page)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-label-md font-medium transition-all ${
                      currentPage === page ? "bg-primary text-on-primary shadow-md" : "text-on-surface-variant hover:bg-surface-container"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary transition-all disabled:opacity-50"
              >
                <span className="material-symbols-outlined icon-sm">chevron_right</span>
              </button>
            </div>
          )}
        </section>
      </div>

      {toast && (
        <div className="fixed bottom-lg right-lg z-50 glass-card px-lg py-md rounded-xl flex items-center gap-sm shadow-lg">
          <span className={`material-symbols-outlined ${toast.type === "success" ? "text-tertiary" : "text-error"}`}>
            {toast.type === "success" ? "check_circle" : "error"}
          </span>
          <span className="font-label-md text-label-md text-on-surface">{toast.message}</span>
        </div>
      )}
    </main>
  );
};

const ProductCard = ({ product, onAddToCart, adding }) => {
  return (
    <div className="group relative space-y-md">
      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-surface-container-low shadow-sm hover:shadow-xl transition-all duration-500">
        <img
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          src={product.images?.length ? `${API_BASE}/${product.images[0]}` : "/placeholder.png"}
          alt={product.name}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center gap-md">
          <Link
            to={`/collections/${product.slug}`}
            className="bg-white/20 backdrop-blur-md text-white px-xl py-sm rounded-full font-label-md text-label-md hover:bg-white/30 transition-all active:scale-95 border border-white/20"
          >
            Quick View
          </Link>
          <button
            onClick={onAddToCart}
            disabled={adding}
            className="bg-primary text-on-primary px-xl py-sm rounded-full font-label-md text-label-md hover:bg-primary-container hover:shadow-lg transition-all active:scale-95 disabled:opacity-50"
          >
            <span className="material-symbols-outlined icon-sm align-middle mr-sm">add_shopping_cart</span>
            {adding ? "Adding..." : "Add to Cart"}
          </button>
        </div>

        <button className="absolute top-md right-md w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-on-surface hover:text-error transition-colors shadow-sm">
          <span className="material-symbols-outlined">favorite</span>
        </button>
      </div>

      <div className="px-1">
        <p className="text-on-surface-variant text-label-sm font-semibold uppercase tracking-widest">{product.category || "General"}</p>
        <Link to={`/collections/${product.slug}`} className="font-headline-md-mobile text-headline-md-mobile mt-xs text-on-surface group-hover:text-primary transition-colors block">
          {product.name}
        </Link>
        <p className="text-primary font-headline-md mt-1">${product.price}</p>
      </div>
    </div>
  );
};

export default CollectionsPage;