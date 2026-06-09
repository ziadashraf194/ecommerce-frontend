import React, { useState, useEffect, useRef } from "react";
import { API_BASE } from "../config";
import { getToken } from "../services/auth";

const HomePage = () => {
  const cardsRef = useRef([]);
  const token = getToken();

  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_BASE}/Category/`);
        const data = await res.json();
        if (res.ok && data.categories) {
          setCategories(data.categories);
        }
      } catch (err) {
        console.error("Failed to fetch categories", err);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_BASE}/product/?limit=4`);
        const data = await res.json();
        if (res.ok && data.products) {
          setProducts(data.products);
        }
      } catch (err) {
        console.error("Failed to fetch products", err);
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = async (productSlug) => {
    if (!token) {
      setToast({ type: "error", message: "Please log in to add items to cart." });
      setTimeout(() => setToast(null), 3000);
      return;
    }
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
      if (!res.ok) throw new Error(data.message || "Failed to add to cart");
      setToast({ type: "success", message: "Added to cart successfully!" });
    } catch (err) {
      setToast({ type: "error", message: err.message });
    } finally {
      setTimeout(() => setToast(null), 3000);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-10");
          }
        });
      },
      { threshold: 0.1 }
    );

    const currentCards = cardsRef.current;
    currentCards.forEach((card) => {
      if (card) {
        card.classList.add(
          "opacity-0",
          "translate-y-10",
          "transition-all",
          "duration-700",
          "ease-out"
        );
        observer.observe(card);
      }
    });

    return () => {
      currentCards.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, [categories, products]);

  const categoriesScrollRef = useRef(null);
  const scrollCategories = (direction) => {
    if (categoriesScrollRef.current) {
      const scrollAmount = 280;
      categoriesScrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="pt-2xl">
      <section className="relative h-screen md:h-[921px] flex items-center justify-center overflow-hidden px-margin-mobile md:px-margin-desktop">
        <div className="absolute inset-0 z-0">
          <img
            alt="Hero"
            className="w-full h-full object-cover grayscale-[20%] brightness-90"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKKgF6LfuBSOE62kqnTC71qU7cCN2BYeuknOydqtXQv7gwo40IAwfoyddv_uJxLMZ19S-N8wktszbfeAhyCh5yZPOxpK1kn77oMdLGpBHoLC1C-G-zyLaFPqy0HmRz_JLePy_hls3klfirFR5cOQfPKzZz2SnUQEYrT3hcwhC2rkyrhRjbmb_vBM3W-6YFzZxF-Tmgj3A8gp5cgsqXo07xCGS3bcP3KbRoIciIDHWH0Qtz37oufwwPOM5ymn4Ve6qzmwEpj16Je_4"
          />
        </div>
        <div className="relative z-10 glass-card p-xl md:p-2xl rounded-xl max-w-2xl w-full text-center shadow-indigo mx-margin-mobile md:mx-0">
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-[0.2em] mb-md block">
            Summer Series 2024
          </span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-md">
            The Art of Living Well
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-xl">
            Curated minimalist essentials for the modern home. Crafted with precision, designed for longevity.
          </p>
          <div className="flex flex-col md:flex-row gap-md justify-center">
            <button className="bg-primary text-on-primary px-xl py-md rounded-lg font-label-md text-label-md hover:-translate-y-1 hover:shadow-lg transition-all active:scale-95">
              Explore Collection
            </button>
            <button className="border border-outline-variant text-on-surface px-xl py-md rounded-lg font-label-md text-label-md hover:bg-surface-container-low transition-all active:scale-95">
              Watch Film
            </button>
          </div>
        </div>
      </section>

      <section className="py-2xl max-w-7xl mx-auto px-gutter">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-xl gap-md">
          <div>
            <h2 className="font-headline-md text-headline-md-mobile md:text-headline-md text-on-surface">
              Featured Collections
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-sm">
              Meticulously organized by function and form.
            </p>
          </div>
          {categories.length > 3 && (
            <a
              href="/collections"
              className="text-primary font-label-md text-label-md flex items-center gap-xs hover:gap-sm transition-all shrink-0"
            >
              View All <span className="material-symbols-outlined">arrow_forward</span>
            </a>
          )}
        </div>

        {loadingCategories ? (
          <div className="text-center py-2xl text-on-surface-variant">Loading categories...</div>
        ) : categories.length === 0 ? (
          <div className="text-center py-2xl text-on-surface-variant">No categories found.</div>
        ) : categories.length <= 3 ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-lg">
            {categories[0] && (
              <div
                className="md:col-span-8 group relative overflow-hidden rounded-xl border border-outline-variant/10 cursor-pointer h-64 md:h-auto"
                ref={(el) => (cardsRef.current[0] = el)}
              >
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={`${API_BASE}/${categories[0].image}`}
                  alt={categories[0].name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent flex flex-col justify-end p-lg md:p-xl">
                  <h3 className="font-title-sm text-title-sm text-white mb-xs">{categories[0].name}</h3>
                  <p className="text-white/80 font-body-md text-body-md line-clamp-2">{categories[0].description}</p>
                </div>
              </div>
            )}
            <div className="md:col-span-4 grid grid-rows-2 gap-lg">
              {categories[1] && (
                <div
                  className="group relative overflow-hidden rounded-xl border border-outline-variant/10 cursor-pointer h-40 md:h-auto"
                  ref={(el) => (cardsRef.current[1] = el)}
                >
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={`${API_BASE}/${categories[1].image}`}
                    alt={categories[1].name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent flex flex-col justify-end p-md md:p-lg">
                    <h3 className="font-title-sm text-title-sm text-white mb-xs">{categories[1].name}</h3>
                    <p className="text-white/80 font-body-md text-body-md line-clamp-2">{categories[1].description}</p>
                  </div>
                </div>
              )}
              {categories[2] && (
                <div
                  className="group relative overflow-hidden rounded-xl border border-outline-variant/10 cursor-pointer h-40 md:h-auto"
                  ref={(el) => (cardsRef.current[2] = el)}
                >
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={`${API_BASE}/${categories[2].image}`}
                    alt={categories[2].name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent flex flex-col justify-end p-md md:p-lg">
                    <h3 className="font-title-sm text-title-sm text-white mb-xs">{categories[2].name}</h3>
                    <p className="text-white/80 font-body-md text-body-md line-clamp-2">{categories[2].description}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-md">
            <div
              ref={categoriesScrollRef}
              className="flex gap-lg overflow-x-auto no-scrollbar scroll-smooth pb-2 -mx-gutter px-gutter"
            >
              {categories.map((cat, idx) => (
                <div
                  key={cat._id}
                  className="flex-shrink-0 w-64 md:w-72 group relative overflow-hidden rounded-xl border border-outline-variant/10 cursor-pointer"
                  ref={(el) => (cardsRef.current[idx] = el)}
                >
                  <img
                    className="w-full h-40 md:h-48 object-cover transition-transform duration-700 group-hover:scale-110"
                    src={`${API_BASE}/${cat.image}`}
                    alt={cat.name}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent flex flex-col justify-end p-md md:p-lg">
                    <h3 className="font-title-sm text-title-sm text-white mb-xs">{cat.name}</h3>
                    <p className="text-white/80 font-body-md text-body-md line-clamp-2">{cat.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-md">
              <button
                onClick={() => scrollCategories("left")}
                className="w-10 h-10 rounded-full bg-surface border border-outline-variant flex items-center justify-center hover:bg-surface-container-low transition-colors"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button
                onClick={() => scrollCategories("right")}
                className="w-10 h-10 rounded-full bg-surface border border-outline-variant flex items-center justify-center hover:bg-surface-container-low transition-colors"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="py-2xl bg-surface-container-low/30">
        <div className="max-w-7xl mx-auto px-gutter">
          <div className="flex flex-col md:flex-row justify-between items-center mb-xl gap-md">
            <h2 className="font-headline-md text-headline-md-mobile md:text-headline-md text-on-surface">
              The New Arrivals
            </h2>
            <div className="flex gap-sm">
              <button className="p-sm rounded-full border border-outline-variant hover:bg-surface transition-all active:scale-90">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="p-sm rounded-full border border-outline-variant hover:bg-surface transition-all active:scale-90">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>

          {loadingProducts ? (
            <div className="text-center py-2xl text-on-surface-variant">Loading products...</div>
          ) : products.length === 0 ? (
            <div className="text-center py-2xl text-on-surface-variant">No products yet.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
              {products.map((product, idx) => (
                <ProductCard
                  key={product._id}
                  ref={(el) => (cardsRef.current[3 + idx] = el)}
                  imgSrc={
                    product.images && product.images.length > 0
                      ? `${API_BASE}/${product.images[0]}`
                      : "/placeholder.png"
                  }
                  title={product.name}
                  price={`$${product.price}`}
                  tag={product.category || "General"}
                  onAddToCart={() => handleAddToCart(product.slug)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-2xl px-gutter max-w-5xl mx-auto">
        <div className="glass-card rounded-2xl p-xl md:p-2xl flex flex-col md:flex-row items-center gap-xl text-center md:text-left shadow-indigo">
          <div className="flex-1">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-sm">The Aura Journal</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Join our inner circle for early access to collection drops, artist interviews, and curated design inspiration.
            </p>
          </div>
          <form className="flex-1 w-full flex flex-col sm:flex-row gap-sm">
            <input
              className="flex-1 bg-surface-container border border-outline-variant/30 rounded-lg px-md py-sm font-body-md focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              placeholder="Email Address"
              type="email"
            />
            <button className="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md text-label-md whitespace-nowrap active:scale-95 transition-transform">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      {toast && (
        <div className="fixed bottom-lg right-lg z-50 glass-card px-lg py-md rounded-xl flex items-center gap-sm shadow-lg animate-fade-in">
          <span className={`material-symbols-outlined ${toast.type === "success" ? "text-tertiary" : "text-error"}`}>
            {toast.type === "success" ? "check_circle" : "error"}
          </span>
          <span className="font-label-md text-label-md text-on-surface">{toast.message}</span>
        </div>
      )}
    </main>
  );
};

const ProductCard = React.forwardRef(({ imgSrc, title, price, tag, onAddToCart }, ref) => {
  return (
    <div ref={ref} className="group bg-surface-container-lowest rounded-xl p-md border border-outline-variant/10 shadow-sm hover:shadow-indigo transition-all duration-500 hover:-translate-y-2">
      <div className="aspect-square rounded-lg bg-surface-variant/20 overflow-hidden mb-md p-lg">
        <img
          className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          src={imgSrc}
          alt={title}
        />
      </div>
      <div className="flex justify-between items-start mb-xs">
        <h4 className="font-title-sm text-body-lg text-on-surface pr-2">{title}</h4>
        <span className="text-primary font-label-md text-label-md whitespace-nowrap">{price}</span>
      </div>
      <p className="font-label-md text-label-md text-outline mb-md">{tag}</p>
      <button
        onClick={onAddToCart}
        className="w-full py-sm rounded-lg border border-primary/20 text-primary font-label-md text-label-md hover:bg-primary hover:text-white transition-all"
      >
        Add to Cart
      </button>
    </div>
  );
});

export default HomePage;