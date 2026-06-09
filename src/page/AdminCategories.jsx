import { useState, useEffect } from "react";
import { getToken } from "../services/auth";
import AdminSidebar from "../components/AdminSidebar";
import { API_BASE } from "../config";

const AdminCategories = () => {
  const token = getToken();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formImage, setFormImage] = useState(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/Category/`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load categories");
      setCategories(data.categories || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const openAddModal = () => {
    setEditingCategory(null);
    setFormName("");
    setFormDescription("");
    setFormImage(null);
    setShowModal(true);
  };

  const openEditModal = (category) => {
    setEditingCategory(category);
    setFormName(category.name);
    setFormDescription(category.description);
    setFormImage(null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingCategory(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", formName);
    formData.append("description", formDescription);
    if (formImage) {
      formData.append("image", formImage);
    }

    try {
      let url = `${API_BASE}/Category/`;
      let method = "POST";
      if (editingCategory) {
        url = `${API_BASE}/Category/${editingCategory.slug}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Error occurred");

      fetchCategories();
      closeModal();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (slug) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    try {
      const res = await fetch(`${API_BASE}/Category/${slug}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to delete");
      fetchCategories();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleImageChange = (e) => {
    setFormImage(e.target.files[0]);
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
          <h2 className="font-headline-md text-headline-md text-on-surface">Categories</h2>
          <button
            onClick={openAddModal}
            className="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md text-label-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-sm active:scale-95"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            Add Category
          </button>
        </header>

        <div className="px-margin-desktop py-xl max-w-7xl mx-auto space-y-xl">
          {categories.length === 0 ? (
            <div className="text-center text-on-surface-variant py-2xl">
              No categories yet. Create one to get started.
            </div>
          ) : (
            <div className="glass-panel rounded-xl overflow-hidden custom-shadow">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant/10">
                      <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Image</th>
                      <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Name</th>
                      <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Description</th>
                      <th className="px-lg py-md font-label-md text-label-md text-on-surface-variant">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {categories.map((cat) => (
                      <tr key={cat._id} className="hover:bg-surface-container-lowest/50 transition-colors">
                        <td className="px-lg py-md">
                          <img
                            src={`${API_BASE}/${cat.image}`}
                            alt={cat.name}
                            className="w-12 h-12 rounded-lg object-cover border border-outline-variant/30"
                          />
                        </td>
                        <td className="px-lg py-md font-medium text-on-surface">{cat.name}</td>
                        <td className="px-lg py-md text-on-surface-variant text-body-md max-w-[200px] truncate">
                          {cat.description}
                        </td>
                        <td className="px-lg py-md">
                          <div className="flex gap-sm">
                            <button
                              onClick={() => openEditModal(cat)}
                              className="p-sm rounded-full hover:bg-surface-container text-primary transition-colors"
                              title="Edit"
                            >
                              <span className="material-symbols-outlined">edit</span>
                            </button>
                            <button
                              onClick={() => handleDelete(cat.slug)}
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
                {editingCategory ? "Edit Category" : "New Category"}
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
                  placeholder="Category name"
                />
              </div>
              <div>
                <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">Description</label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-md py-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-body-md resize-none"
                  placeholder="Category description"
                />
              </div>
              <div>
                <label className="block font-label-md text-label-md mb-sm text-on-surface-variant">
                  Image {editingCategory && "(optional)"}
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="block w-full text-body-md text-on-surface-variant file:mr-md file:py-sm file:px-md file:rounded-xl file:border-0 file:bg-primary/10 file:text-primary file:font-label-md file:text-label-md hover:file:bg-primary/20 transition-all cursor-pointer"
                  />
                </div>
                {editingCategory && !formImage && (
                  <p className="text-[12px] text-outline mt-xs">Leave empty to keep the current image</p>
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
                    {editingCategory ? "save" : "add"}
                  </span>
                  {editingCategory ? "Update" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;