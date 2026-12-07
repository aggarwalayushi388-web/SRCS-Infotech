
import { useEffect, useState } from "react";

import {
  Plus,
  Trash2,
  Image as ImageIcon,
  Upload,
  X,
  Pencil,
  Save,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const emptyForm = {
  title: "",
  category: "Activities",
  image: "",
};

// =====================================
// API REQUEST HELPER
// =====================================

const apiRequest = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || `Request failed: ${response.status}`
    );
  }

  return data;
};

export default function ManageGallery() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const [editingId, setEditingId] = useState(null);

  const [imageError, setImageError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // =====================================
  // FETCH GALLERY FROM MONGODB
  // =====================================

  const fetchGallery = async () => {
    try {
      setLoading(true);
      setImageError("");

      const data = await apiRequest("/api/gallery");

      setItems(data.gallery || []);
    } catch (error) {
      setImageError(error.message || "Unable to load gallery images.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  // =====================================
  // HANDLE INPUT CHANGE
  // =====================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =====================================
  // SELECT IMAGE FROM FILE EXPLORER
  // =====================================

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setImageError("");
    setSuccessMessage("");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setImageError(
        "Please select a JPG, PNG, WEBP or GIF image."
      );

      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setImageError(
        "Image size must be less than 2 MB."
      );

      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        image: reader.result,
      }));
    };

    reader.onerror = () => {
      setImageError(
        "Unable to read image. Please try again."
      );
    };

    reader.readAsDataURL(file);

    e.target.value = "";
  };

  // =====================================
  // REMOVE SELECTED IMAGE
  // =====================================

  const removeSelectedImage = () => {
    setForm((prev) => ({
      ...prev,
      image: "",
    }));

    setImageError("");
  };

  // =====================================
  // RESET FORM
  // =====================================

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setImageError("");
    setSuccessMessage("");
  };

  // =====================================
  // ADD / UPDATE GALLERY IMAGE
  // =====================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      setImageError("Please enter an image title.");
      return;
    }

    if (!form.image) {
      setImageError("Please select a gallery image.");
      return;
    }

    try {
      setSaving(true);
      setImageError("");
      setSuccessMessage("");

      const isEditing = Boolean(editingId);

      const endpoint = isEditing
        ? `/api/gallery/${editingId}`
        : "/api/gallery";

      const data = await apiRequest(endpoint, {
        method: isEditing ? "PUT" : "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          title: form.title.trim(),
          category: form.category,
          image: form.image,
        }),
      });

      setSuccessMessage(
        isEditing
          ? "Gallery image updated successfully!"
          : "Gallery image added successfully!"
      );

      setForm(emptyForm);
      setEditingId(null);

      await fetchGallery();
    } catch (error) {
      setImageError(
        error.message || "Unable to save gallery image."
      );
    } finally {
      setSaving(false);
    }
  };

  // =====================================
  // EDIT GALLERY IMAGE
  // =====================================

  const handleEdit = (item) => {
    setEditingId(item._id);

    setForm({
      title: item.title,
      category: item.category,
      image: item.image,
    });

    setImageError("");
    setSuccessMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================
  // DELETE GALLERY IMAGE
  // =====================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this gallery image?"
    );

    if (!confirmed) return;

    try {
      setImageError("");
      setSuccessMessage("");

      await apiRequest(`/api/gallery/${id}`, {
        method: "DELETE",
      });

      setItems((prev) =>
        prev.filter((item) => item._id !== id)
      );

      if (editingId === id) {
        setForm(emptyForm);
        setEditingId(null);
      }

      setSuccessMessage(
        "Gallery image deleted successfully!"
      );
    } catch (error) {
      setImageError(
        error.message || "Unable to delete gallery image."
      );
    }
  };

  // =====================================
  // UI
  // =====================================

  return (
    <div className="admin-content-page">

      {/* HEADER */}

      <div className="admin-content-header">
        <div>
          <span className="admin-eyebrow">
            WEBSITE MANAGEMENT
          </span>

          <h1>Gallery Management</h1>

          <p>
            Add, edit and organize photos of your institute.
          </p>
        </div>

        <div className="admin-page-icon">
          <ImageIcon />
        </div>
      </div>

      {/* ADD / EDIT IMAGE FORM */}

      <form
        className="admin-form-card"
        onSubmit={handleSubmit}
      >
        <h2>
          {editingId
            ? "Edit Gallery Image"
            : "Add Gallery Image"}
        </h2>

        <div className="admin-form-grid">

          <label>
            Image Title

            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Computer Lab"
              required
            />
          </label>

          <label>
            Image Category

            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option>Activities</option>
              <option>Classroom</option>
              <option>Events</option>
              <option>Students</option>
              <option>Infrastructure</option>
            </select>
          </label>

          <div className="admin-full-field">
            <label className="admin-gallery-upload-label">
              {editingId
                ? "Change Gallery Image (Optional)"
                : "Select Gallery Image"}
            </label>

            <label
              htmlFor="gallery-image-upload"
              className="admin-gallery-upload-box"
            >
              <div className="admin-gallery-upload-icon">
                <Upload size={24} />
              </div>

              <div>
                <strong>
                  Choose Image from Computer
                </strong>

                <span>
                  JPG, PNG, WEBP or GIF (Maximum 2 MB)
                </span>
              </div>

              <span className="admin-gallery-browse">
                Browse Files
              </span>
            </label>

            <input
              id="gallery-image-upload"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleImageUpload}
              hidden
            />
          </div>
        </div>

        {/* ERROR MESSAGE */}

        {imageError && (
          <p className="admin-gallery-error">
            {imageError}
          </p>
        )}

        {/* SUCCESS MESSAGE */}

        {successMessage && (
          <p className="admin-gallery-success">
            {successMessage}
          </p>
        )}

        {/* IMAGE PREVIEW */}

        {form.image && (
          <div className="admin-image-preview">
            <div className="admin-gallery-preview-heading">
              <strong>Image Preview</strong>

              <button
                type="button"
                onClick={removeSelectedImage}
                title="Remove selected image"
              >
                <X size={17} />
              </button>
            </div>

            <img
              src={form.image}
              alt="Gallery preview"
            />
          </div>
        )}

        {/* FORM BUTTONS */}

        <div className="admin-gallery-form-actions">
          <button
            className="admin-primary-btn"
            type="submit"
            disabled={saving}
          >
            {editingId ? (
              <Save size={17} />
            ) : (
              <Plus size={17} />
            )}

            {saving
              ? "Saving..."
              : editingId
                ? "Update Image"
                : "Add Image"}
          </button>

          {editingId && (
            <button
              className="admin-gallery-cancel-btn"
              type="button"
              onClick={resetForm}
              disabled={saving}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {/* GALLERY IMAGES */}

      <div className="admin-table-card">

        <div className="admin-table-heading">
          <h2>Gallery Images</h2>

          <span>{items.length} Images</span>
        </div>

        {loading ? (
          <div className="admin-empty-state">
            Loading gallery images...
          </div>
        ) : items.length === 0 ? (
          <div className="admin-empty-state">
            No gallery images added yet.
          </div>
        ) : (
          <div className="admin-gallery-grid">

            {items.map((item) => (
              <article
                className="admin-gallery-item"
                key={item._id}
              >
                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="admin-gallery-info">
                  <div>
                    <h3>{item.title}</h3>

                    <span>{item.category}</span>
                  </div>

                  <div className="admin-gallery-actions">

                    <button
                      type="button"
                      className="edit-action"
                      onClick={() => handleEdit(item)}
                      title="Edit image"
                      aria-label={`Edit ${item.title}`}
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      className="delete-action"
                      onClick={() => handleDelete(item._id)}
                      title="Delete image"
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>
                </div>
              </article>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}
