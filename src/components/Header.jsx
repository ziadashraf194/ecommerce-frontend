import { Link, useLocation } from "react-router-dom";

const Header = ({ user, isDark, toggleTheme, onLogout, cartCount = 0 }) => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `font-body-md text-body-md transition-colors duration-300 ${
      isActive(path)
        ? "text-primary dark:text-inverse-primary font-medium border-b-2 border-primary pb-1"
        : "text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary"
    }`;

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/70 dark:bg-surface-container-high/70 backdrop-blur-xl border-b border-on-surface/10 dark:border-outline-variant/10 shadow-sm">
      <nav className="flex justify-between items-center px-gutter py-md max-w-7xl mx-auto">
        <Link
          to="/"
          className="font-display-lg text-display-lg-mobile md:text-display-lg tracking-tighter text-on-surface dark:text-inverse-on-surface"
        >
          AURA
        </Link>

        <div className="hidden md:flex items-center gap-xl">
          <Link to="/shop" className={linkClass("/shop")}>Shop</Link>
          <Link to="/collections" className={linkClass("/collections")}>Collections</Link>
          <Link to="/about" className={linkClass("/about")}>About</Link>
          <Link to="/journal" className={linkClass("/journal")}>Journal</Link>
        </div>

        <div className="flex items-center gap-lg">
          {/* <button
            aria-label="Toggle Theme"
            className="p-sm rounded-full hover:bg-surface-container transition-colors active:scale-95"
            onClick={toggleTheme}
          >
            <span className="material-symbols-outlined text-on-surface">
              {isDark ? "light_mode" : "dark_mode"}
            </span>
          </button> */}

          <div className="hidden md:flex relative items-center">
            <span className="material-symbols-outlined absolute left-md text-outline">search</span>
            <input
              className="bg-surface-container-low border-none rounded-full py-sm pl-xl pr-lg text-body-md focus:ring-2 focus:ring-primary/20 w-64 transition-all"
              placeholder="Search..."
              type="text"
            />
          </div>

          <Link
            to="/cart"
            className="flex items-center gap-xs active:scale-95 transition-transform text-primary dark:text-inverse-primary relative"
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-on-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
            <span className="hidden md:inline font-label-md text-label-md">Cart</span>
          </Link>

          {user ? (
            <div className="flex items-center gap-md">
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="hidden md:flex items-center gap-sm text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md"
                >
                  <span className="material-symbols-outlined">dashboard</span>
                  Dashboard
                </Link>
              )}

              <Link
                to="/account"
                className="hidden md:flex items-center gap-sm text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md"
              >
                <span className="material-symbols-outlined">person</span>
                {user.firstName || user.slug || "Account"}
              </Link>

              <button
                onClick={onLogout}
                className="p-sm rounded-full hover:bg-surface-container transition-colors text-on-surface-variant"
                title="Logout"
              >
                <span className="material-symbols-outlined">logout</span>
              </button>
            </div>
          ) : (
            <Link
              to="/auth"
              className="flex items-center gap-sm text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md"
            >
              <span className="material-symbols-outlined">login</span>
              Sign In
            </Link>
          )}

          <button className="md:hidden p-sm text-on-surface">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;