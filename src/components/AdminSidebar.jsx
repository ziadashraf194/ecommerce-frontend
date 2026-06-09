import { Link, useLocation } from "react-router-dom";
import { getUser } from "../services/auth";
import { useState, useEffect } from "react";

const AdminSidebar = () => {
  const location = useLocation();
  const [adminName, setAdminName] = useState("Admin");

  useEffect(() => {
    const user = getUser();
    if (user) {
      const name = `${user.firstName || ''} ${user.lastName || ''}`.trim();
      if (name) setAdminName(name);
      else if (user.slug) setAdminName(user.slug);
    }
  }, []);

  const isActive = (path) => location.pathname === path;

  const linkClass = (path) =>
    `flex items-center gap-md px-md py-sm rounded-lg transition-colors ${
      isActive(path)
        ? "text-primary bg-primary-container/10 font-medium"
        : "text-on-surface-variant hover:bg-surface-container"
    }`;

  return (
    <aside className="w-64 border-r border-outline-variant/20 bg-surface flex flex-col z-40 h-screen sticky top-0">
      <div className="px-lg py-xl">
        <Link to="/admin" className="font-display-lg text-headline-md tracking-tighter text-on-surface">
          AURA
        </Link>
      </div>
      <nav className="flex-1 px-md space-y-xs overflow-y-auto">
        <Link to="/admin" className={linkClass("/admin")}>
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-label-md text-label-md">Overview</span>
        </Link>
        <Link to="/admin/orders" className={linkClass("/admin/orders")}>
          <span className="material-symbols-outlined">shopping_bag</span>
          <span className="font-label-md text-label-md">Orders</span>
        </Link>
        <Link to="/admin/products" className={linkClass("/admin/products")}>
          <span className="material-symbols-outlined">inventory_2</span>
          <span className="font-label-md text-label-md">Products</span>
        </Link>
        <Link to="/admin/categories" className={linkClass("/admin/categories")}>
          <span className="material-symbols-outlined">category</span>
          <span className="font-label-md text-label-md">Categories</span>
        </Link>
        <Link to="/admin/customers" className={linkClass("/admin/customers")}>
          <span className="material-symbols-outlined">group</span>
          <span className="font-label-md text-label-md">Customers</span>
        </Link>
        <Link to="/admin/analytics" className={linkClass("/admin/analytics")}>
          <span className="material-symbols-outlined">analytics</span>
          <span className="font-label-md text-label-md">Analytics</span>
        </Link>
      </nav>
      <div className="p-lg border-t border-outline-variant/20">
        <div className="flex items-center gap-md">
          <div className="w-10 h-10 rounded-full bg-primary-fixed-dim flex items-center justify-center overflow-hidden border border-outline-variant/30">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZugQzFWTdrQvM5nm6_aDx1wOipi0zBbj7n_TIrwgIRMR1s1sV300kXHIsY1h5_bQJPsOH5gDE1zEG6oeQ96kaXS1mgbgLVdS3Tr0KGxSgyJdEdcZpAgOoR7ghxGQGxYyHLpPCojVtiWFaK0Zmput59gLhKoT158x8D2_wxNNi2VBG7LHgACvoxtrQdus4NAdBBru4zcjfRug_kiOjcSmZOVOt4b8x9VfmuYl3Dv2AOiBys31JHYznXzJRg1yO42lNPjkyw0-5Pbk"
              alt="Admin"
            />
          </div>
          <div>
            <p className="font-label-md text-label-md text-on-surface">{adminName}</p>
            <p className="text-[12px] text-on-surface-variant">Admin Access</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;