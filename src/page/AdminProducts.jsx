import { useState, useEffect } from "react";
import { getToken } from "../services/auth";
import AdminSidebar from "../components/AdminSidebar";
import { API_BASE } from "../config";

const AdminProducts = () => {
  const token = getToken();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [formStock, setFormStock] = useState("");
  const [formImages, setFormImages] = useState([]); 
  const [existingImages, setExistingImages] = useState([]); 

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productsRes, categoriesRes] = await Promise.all([
        fetch(`${API_BASE}/product/`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`${API_BASE}/Category/`, { headers: { Authorization: `Bearer ${token}` } })
      ]);

      const productsData = await productsRes.json();
      const categoriesData = await categoriesRes.json();

      if (!productsRes.ok) throw new Error(productsData.message || "Failed to load products");
      if (!categoriesRes.ok) throw new Error(categoriesData.message || "Failed to load categories");

      setProducts(productsData.products || []);
      setCategories(categoriesData.categories || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormName("");
    setFormDescription("");
    setFormPrice("");
    setFormCategory("");
    setFormStock("");
    setFormImages([]);
    setExistingImages([]);
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormDescription(product.description);
    setFormPrice(product.price.toString());
    setFormCategory(product.category || "");
    setFormStock(product.stock.toString());
    setFormImages([]);
    setExistingImages(product.images || []);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProduct(null);
  };

  const handleRemoveExistingImage = (index) => {
    const updated = existingImages.filter((_, i) => i !== index);
    setExistingImages(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", formName);
    formData.append("description", formDescription);
    formData.append("price", formPrice);
    formData.append("category", formCategory);
    formData.append("stock", formStock);

    for (let i = 0; i < formImages.length; i++) {
      formData.append("images", formImages[i]);
    }

    try {
      let url = `${API_BASE}/product/`;
      let method = "POST";
      if (editingProduct) {
        url = `${API_BASE}/product/${editingProduct.slug}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "حدث خطأ");

      fetchData();
      closeModal();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (slug) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا المنتج؟")) return;
    try {
      const res = await fetch(`${API_BASE}/product/${slug}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "فشل الحذف");
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleImagesChange = (e) => {
    setFormImages(Array.from(e.target.files));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-primary font-headline-md">جارِ التحميل...</div>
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
          <h2 className="font-headline-md text-headline-md text-on-surface">Products</h2>
          <button
            onClick={openAddModal}
            className="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md text-label-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-sm active:scale-95"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            Add Product
          </button>
        </header>

        <div className="px-margin-desktop py-xl max-w-7xl mx-auto space-y-xl">
          {products.length === 0 ? (
            <div className="text-center text-on-surface-variant py-2xl">
              No products yet. Create one to get started.
            </div>
          ) : (
            <div className="glass-panel rounded-xl overflow-hidden custom-shadow">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant/10">
                      <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Image</th>
                      <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Name</th>
                      <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Price</th>
                      <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Category</th>
                      <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Stock</th>
                      <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {products.map((prod) => (
                      <tr key={prod._id} className="hover:bg-surface-container-lowest/50 transition-colors">
                        <td className="px-lg py-md">
                          <img
                            src={prod.images && prod.images.length > 0 ? `${API_BASE}/${prod.images[0]}` : "/placeholder.png"}
                            alt={prod.name}
                            className="w-12 h-12 rounded-lg object-cover border border-outline-variant/30"
                          />
                        </td>
                        <td className="px-lg py-md font-medium text-on-surface">{prod.name}</td>
                        <td className="px-lg py-md text-on-surface font-medium">${prod.price}</td>
                        <td className="px-lg py-md text-on-surface-variant text-body-md">{prod.category}</td>
                        <td className="px-lg py-md">
                          <span className={`font-medium ${prod.stock < 5 ? "text-error" : "text-on-surface"}`}>
                            {prod.stock}
                          </span>
                        </td>
                        <td className="px-lg py-md">
                          <div className="flex gap-sm">
                            <button
                              onClick={() => openEditModal(prod)}
                              className="p-sm rounded-full hover:bg-surface-container text-primary transition-colors"
                              title="Edit"
                            >
                              <span className="material-symbols-outlined">edit</span>
                            </button>
                            <button
                              onClick={() => handleDelete(prod.slug)}
                              className="p-sm rounded-full hover:bg-surface-container text-error transition-colors"
                              title="Delete"
                            >
                              <span className="material-symbols-outlined">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm transition-opacity"
          onClick={closeModal}
        >
          <div
            className="glass-panel rounded-2xl p-xl w-full max-w-lg mx-4 shadow-2xl border border-white/20 transform transition-all scale-100 opacity-100"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-lg">
              <h3 className="font-title-sm text-title-sm text-on-surface">
                {editingProduct ? "Edit Product" : "New Product"}
              </h3>
              <button
                onClick={closeModal}
                className="p-sm rounded-full hover:bg-surface-container transition-colors text-on-surface-variant"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-lg">
              <div>
                <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">Name</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  required
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-md"
                  placeholder="Product name"
                />
              </div>
              <div>
                <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">Description</label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-md resize-none"
                  placeholder="Product description"
                />
              </div>
              <div className="grid grid-cols-2 gap-md">
                <div>
                  <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">Price</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    required
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-md"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">Stock</label>
                  <input
                    type="number"
                    min="0"
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    required
                    className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-md"
                    placeholder="0"
                  />
                </div>
              </div>
              <div>
                <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">Category</label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-md"
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat._id} value={cat.slug}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">
                  {editingProduct ? "Current Images" : "Images"}
                </label>
                {existingImages.length > 0 && (
                  <div className="grid grid-cols-4 gap-md mb-md">
                    {existingImages.map((img, idx) => (
                      <div key={idx} className="relative group">
                        <img
                          src={`${API_BASE}/${img}`}
                          alt={`Product image ${idx + 1}`}
                          className="w-full h-20 object-cover rounded-lg border border-outline-variant/30"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveExistingImage(idx)}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-error text-on-error rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <span className="material-symbols-outlined text-[14px]">close</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImagesChange}
                    className="block w-full text-body-md text-on-surface-variant file:mr-md file:py-sm file:px-md file:rounded-xl file:border-0 file:bg-primary/10 file:text-primary file:font-label-md file:text-label-md hover:file:bg-primary/20 transition-all cursor-pointer"
                  />
                </div>
                {editingProduct && existingImages.length === 0 && (
                  <p className="text-[12px] text-outline mt-xs">No images yet</p>
                )}
                {formImages.length > 0 && (
                  <p className="text-[12px] text-outline mt-xs">{formImages.length} new file(s) selected</p>
                )}
              </div>
              <div className="flex gap-md justify-end pt-md">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-lg py-sm border border-outline-variant/30 rounded-xl text-on-surface-variant font-label-md hover:bg-surface-container transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-lg py-sm bg-primary text-on-primary rounded-xl font-label-md hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-95 flex items-center gap-sm"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {editingProduct ? "save" : "add"}
                  </span>
                  {editingProduct ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;