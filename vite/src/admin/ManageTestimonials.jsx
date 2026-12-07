
import { useEffect, useState } from "react";

import {
  Plus,
  Trash2,
  Star,
  Video,
  Upload,
  X,
  MessageSquare,
  Pencil,
  Save,
} from "lucide-react";

// =====================================
// API CONFIGURATION
// =====================================

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const emptyForm = {
  name: "",
  course: "",
  message: "",
  rating: "5",
  videoType: "none",
  videoUrl: "",
  videoFile: null,
};

const allowedVideoTypes = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
];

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
    throw new Error(data.message || `Request failed: ${response.status}`);
  }

  return data;
};

// =====================================
// COMPONENT
// =====================================

export default function ManageTestimonials() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [videoPreview, setVideoPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  // =====================================
  // LOAD TESTIMONIALS FROM MONGODB
  // =====================================

  const fetchTestimonials = async () => {
    try {
      setFetching(true);
      setError("");

      const data = await apiRequest("/api/testimonials/admin/all");

      setItems(data.testimonials || []);
    } catch (err) {
      console.error("Testimonials Fetch Error:", err);
      setError(err.message || "Unable to load testimonials.");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  // =====================================
  // RESET FORM
  // =====================================

  const resetForm = () => {
    if (videoPreview && videoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(videoPreview);
    }

    setForm(emptyForm);
    setEditingId(null);
    setVideoPreview("");
  };

  // =====================================
  // FORM INPUT HANDLER
  // =====================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =====================================
  // VIDEO FILE HANDLER
  // =====================================

  const handleVideoChange = (file) => {
    if (!file) return;

    if (!allowedVideoTypes.includes(file.type)) {
      alert("Please select an MP4, WebM or MOV video.");
      return;
    }

    if (file.size > 100 * 1024 * 1024) {
      alert("Video size should be less than 100 MB.");
      return;
    }

    if (videoPreview && videoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(videoPreview);
    }

    const preview = URL.createObjectURL(file);

    setForm((prev) => ({
      ...prev,
      videoType: "upload",
      videoUrl: "",
      videoFile: file,
    }));

    setVideoPreview(preview);
  };

  // =====================================
  // VIDEO TYPE HANDLER
  // =====================================

  const handleVideoType = (type) => {
    if (videoPreview && videoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(videoPreview);
    }

    setVideoPreview("");

    setForm((prev) => ({
      ...prev,
      videoType: type,
      videoUrl: type === "url" ? prev.videoUrl : "",
      videoFile: null,
    }));
  };

  // =====================================
  // ADD / UPDATE TESTIMONIAL
  // =====================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.course.trim() ||
      !form.message.trim()
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (form.videoType === "url") {
      try {
        const url = new URL(form.videoUrl);

        if (!["https:", "http:"].includes(url.protocol)) {
          throw new Error("Invalid URL");
        }
      } catch {
        alert("Please enter a valid video URL.");
        return;
      }
    }

    if (
      form.videoType === "upload" &&
      !form.videoFile &&
      !editingId
    ) {
      alert("Please select a video to upload.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();

      formData.append("name", form.name.trim());
      formData.append("course", form.course.trim());
      formData.append("message", form.message.trim());
      formData.append("rating", form.rating);
      formData.append("videoType", form.videoType);
      formData.append("videoUrl", form.videoUrl.trim());

      if (form.videoFile) {
        formData.append("video", form.videoFile);
      }

      const endpoint = editingId
        ? `/api/testimonials/${editingId}`
        : "/api/testimonials";

      const method = editingId ? "PUT" : "POST";

      const data = await apiRequest(endpoint, {
        method,
        body: formData,
      });

      alert(
        editingId
          ? "Testimonial updated successfully!"
          : "Testimonial added successfully!"
      );

      resetForm();

      await fetchTestimonials();
    } catch (err) {
      console.error("Testimonial Save Error:", err);
      setError(err.message || "Unable to save testimonial.");
      alert(err.message || "Unable to save testimonial.");
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // EDIT TESTIMONIAL
  // =====================================

  const handleEdit = (item) => {
    if (videoPreview && videoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(videoPreview);
    }

    setEditingId(item._id);

    setForm({
      name: item.name || "",
      course: item.course || "",
      message: item.message || "",
      rating: String(item.rating || 5),
      videoType: item.videoType || "none",
      videoUrl:
        item.videoType === "url" ? item.videoUrl || "" : "",
      videoFile: null,
    });

    setVideoPreview(
      item.videoType === "upload" ? item.videoUrl || "" : ""
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================
  // DELETE TESTIMONIAL
  // =====================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this testimonial?"
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setError("");

      await apiRequest(`/api/testimonials/${id}`, {
        method: "DELETE",
      });

      setItems((prev) =>
        prev.filter((item) => item._id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      alert("Testimonial deleted successfully!");
    } catch (err) {
      console.error("Delete Error:", err);
      setError(err.message || "Unable to delete testimonial.");
      alert(err.message || "Unable to delete testimonial.");
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // REMOVE SELECTED VIDEO
  // =====================================

  const removeSelectedVideo = () => {
    if (videoPreview && videoPreview.startsWith("blob:")) {
      URL.revokeObjectURL(videoPreview);
    }

    setVideoPreview("");

    setForm((prev) => ({
      ...prev,
      videoFile: null,
      videoUrl: "",
      videoType: "none",
    }));
  };

  // =====================================
  // VIDEO SOURCE
  // =====================================

  const getVideoSource = (item) => {
    if (item.videoType === "url" || item.videoType === "upload") {
      return item.videoUrl || "";
    }

    return "";
  };

  // =====================================
  // UI
  // =====================================

  return (
    <div className="admin-content-page">

      <div className="admin-content-header">
        <div>
          <span className="admin-eyebrow">
            WEBSITE MANAGEMENT
          </span>

          <h1>Testimonials</h1>

          <p>
            Manage student reviews, feedback and video testimonials.
          </p>
        </div>

        <div className="admin-page-icon">
          <Star />
        </div>
      </div>

      {error && (
        <div className="admin-error-message">
          {error}
        </div>
      )}

      <form
        className="admin-form-card"
        onSubmit={handleSubmit}
      >
        <h2>
          <MessageSquare size={19} />

          {editingId
            ? "Edit Student Testimonial"
            : "Add Student Testimonial"}
        </h2>

        <div className="admin-form-grid">

          <label>
            Student Name

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter student name"
              required
            />
          </label>

          <label>
            Course Name

            <input
              name="course"
              value={form.course}
              onChange={handleChange}
              placeholder="e.g. Web Development"
              required
            />
          </label>

          <label>
            Rating

            <select
              name="rating"
              value={form.rating}
              onChange={handleChange}
            >
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </label>

          <label className="admin-full-field">
            Student Feedback

            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Write student feedback..."
              required
            />
          </label>

          <div className="admin-full-field">
            <label>Testimonial Video</label>

            <div className="testimonial-video-options">

              <button
                type="button"
                className={
                  form.videoType === "none" ? "active" : ""
                }
                onClick={() => handleVideoType("none")}
              >
                No Video
              </button>

              <button
                type="button"
                className={
                  form.videoType === "upload" ? "active" : ""
                }
                onClick={() => handleVideoType("upload")}
              >
                <Upload size={15} />
                Upload Video
              </button>

              <button
                type="button"
                className={
                  form.videoType === "url" ? "active" : ""
                }
                onClick={() => handleVideoType("url")}
              >
                <Video size={15} />
                Video URL
              </button>

            </div>
          </div>

          {form.videoType === "upload" && (
            <label className="admin-full-field">
              Select Student Video

              <input
                type="file"
                accept="video/mp4,video/webm,video/quicktime"
                onChange={(e) =>
                  handleVideoChange(e.target.files?.[0])
                }
              />

              <small>
                MP4, WebM or MOV. Maximum file size: 100 MB.
              </small>
            </label>
          )}

          {form.videoType === "url" && (
            <label className="admin-full-field">
              Video URL

              <input
                type="url"
                name="videoUrl"
                value={form.videoUrl}
                onChange={handleChange}
                placeholder="https://example.com/video.mp4"
                required
              />

              <small>
                Enter a direct video file URL.
              </small>
            </label>
          )}

          {form.videoType === "upload" && videoPreview && (
            <div className="admin-full-field testimonial-video-preview">
              <video
                src={videoPreview}
                controls
                preload="metadata"
              />

              <div>
                <span>
                  {form.videoFile
                    ? form.videoFile.name
                    : "Current uploaded video"}
                </span>

                <button
                  type="button"
                  onClick={removeSelectedVideo}
                >
                  <X size={15} />
                  Remove
                </button>
              </div>
            </div>
          )}

          {form.videoType === "url" && form.videoUrl && (
            <div className="admin-full-field">
              <p className="testimonial-url-note">
                Video URL added. It will be available in the testimonial card.
              </p>
            </div>
          )}

        </div>

        <div className="testimonial-form-actions">

          <button
            className="admin-primary-btn"
            type="submit"
            disabled={loading}
          >
            {editingId ? (
              <Save size={17} />
            ) : (
              <Plus size={17} />
            )}

            {loading
              ? "Please wait..."
              : editingId
                ? "Update Testimonial"
                : "Add Testimonial"}
          </button>

          {editingId && (
            <button
              type="button"
              className="admin-primary-btn"
              onClick={resetForm}
              disabled={loading}
            >
              <X size={17} />
              Cancel Edit
            </button>
          )}

        </div>
      </form>

      <div className="admin-table-card">

        <div className="admin-table-heading">
          <h2>Student Reviews</h2>

          <span>
            {items.length} Reviews
          </span>
        </div>

        {fetching ? (
          <div className="admin-empty-state">
            Loading testimonials...
          </div>
        ) : items.length === 0 ? (
          <div className="admin-empty-state">
            No testimonials added yet.
          </div>
        ) : (
          <div className="admin-testimonial-grid">

            {items.map((item) => {
              const videoSource = getVideoSource(item);

              return (
                <article
                  className="admin-testimonial-item"
                  key={item._id}
                >
                  <div className="admin-rating">
                    {"★".repeat(Number(item.rating || 5))}

                    <span>
                      {"☆".repeat(
                        5 - Number(item.rating || 5)
                      )}
                    </span>
                  </div>

                  <p>“{item.message}”</p>

                  {item.videoType !== "none" && (
                    <div className="testimonial-card-video">

                      {videoSource ? (
                        <video
                          src={videoSource}
                          controls
                          preload="metadata"
                        />
                      ) : (
                        <div className="testimonial-video-missing">
                          <Video size={22} />

                          <span>
                            Video is not available.
                          </span>
                        </div>
                      )}

                    </div>
                  )}

                  <div className="admin-testimonial-bottom">

                    <div>
                      <h3>{item.name}</h3>
                      <span>{item.course}</span>
                    </div>

                    <div className="testimonial-admin-actions">

                      <button
                        className="edit-action"
                        type="button"
                        onClick={() => handleEdit(item)}
                        title="Edit testimonial"
                        disabled={loading}
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        className="delete-action"
                        type="button"
                        onClick={() => handleDelete(item._id)}
                        title="Delete testimonial"
                        disabled={loading}
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>

                  </div>
                </article>
              );
            })}

          </div>
        )}
      </div>

    </div>
  );
}
