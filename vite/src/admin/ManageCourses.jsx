
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api";

import {
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  BookOpen,
  Clock,
  IndianRupee,
  GraduationCap,
  CheckCircle2,
  FileText,
  Upload,
  Download,
  Eye,
  FileUp,
  Layers3,
  Laptop,
} from "lucide-react";

// ==========================================
// COURSE CATEGORIES
// ==========================================

const categories = [
  "Hartron Skill Centre",
  "TechnoGlobe",
  "SRCS",
];

const normalizeCategory = (value) => {
  if (!value || value === "All") return "All";

  const normalized = String(value).toLowerCase().trim();

  const aliases = {
    hartron: "Hartron Skill Centre",
    "hartron skill centre": "Hartron Skill Centre",
    technoglobe: "TechnoGlobe",
    srcs: "SRCS",
  };

  return aliases[normalized] || value;
};

// ==========================================
// FORMAT CURRENCY
// ==========================================

const formatFee = (fee) => {
  if (fee === "" || fee === null || fee === undefined) {
    return "Contact";
  }

  const amount = Number(fee);

  if (!Number.isFinite(amount)) return "Contact";

  return `₹${amount.toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;
};

// ==========================================
// NORMALIZE SKILLS
// ==========================================

const normalizeSkills = (skills) => {
  if (Array.isArray(skills)) {
    return skills.join(", ");
  }

  if (typeof skills === "string") {
    return skills;
  }

  return "";
};

// ==========================================
// EMPTY FORM
// ==========================================

const emptyForm = {
  name: "",
  category: "Hartron Skill Centre",
  duration: "",
  fees: "",
  description: "",
  skills: "",
  status: "Active",
  pdf: null,
};

// ==========================================
// COMPONENT
// ==========================================

function ManageCourses() {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = normalizeCategory(
    searchParams.get("category") || "All"
  );

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");
  const [pdfError, setPdfError] = useState("");

  // ========================================
  // LOAD COURSES FROM MONGODB
  // ========================================

  const loadCourses = async () => {
    try {
      setLoading(true);

      const response = await api.get("/api/courses/admin/all");

      // Supports both Axios response and direct API data.
      const responseData = response?.data ?? response;

      const rows = Array.isArray(responseData)
        ? responseData
        : Array.isArray(responseData?.courses)
          ? responseData.courses
          : [];

      const formattedCourses = rows.map((course) => ({
        ...course,

        id: course._id || course.id,

        category: normalizeCategory(course.category),

        fees: course.fees ?? "",

        skills: normalizeSkills(course.skills),

        status:
          course.active === false
            ? "Inactive"
            : "Active",

        pdf: course.pdfData
          ? {
              name: course.pdfName || "course.pdf",
              dataUrl: course.pdfData,
            }
          : null,
      }));

      setCourses(formattedCourses);
    } catch (error) {
      console.error("Load Courses Error:", error);

      setMessage(
        `Unable to load courses: ${
          error.response?.data?.message ||
          error.message ||
          "Please try again."
        }`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  // ========================================
  // CATEGORY FILTER
  // ========================================

  const categoryCourses =
    selectedCategory === "All"
      ? courses
      : courses.filter(
          (course) => course.category === selectedCategory
        );

  const filteredCourses = categoryCourses.filter((course) => {
    const searchText = [
      course.name,
      course.category,
      course.duration,
      course.description,
      course.skills,
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchText.includes(
      search.toLowerCase()
    );

    const matchesStatus =
      statusFilter === "All" ||
      course.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // ========================================
  // CATEGORY STATISTICS
  // ========================================

  const totalCourses = categoryCourses.length;

  const activeCourses = categoryCourses.filter(
    (course) => course.status === "Active"
  ).length;

  // ========================================
  // AVERAGE COURSE FEE
  // ========================================

  const coursesWithFees = categoryCourses.filter((course) => {
    const fee = Number(course.fees);

    return (
      course.status === "Active" &&
      course.fees !== "" &&
      course.fees !== null &&
      course.fees !== undefined &&
      Number.isFinite(fee) &&
      fee >= 0
    );
  });

  const totalFees = coursesWithFees.reduce(
    (total, course) => total + Number(course.fees),
    0
  );

  const averageFee =
    coursesWithFees.length > 0
      ? Math.round(totalFees / coursesWithFees.length)
      : 0;

  const getCategoryCount = (category) =>
    courses.filter(
      (course) => course.category === category
    ).length;

  // ========================================
  // CHANGE CATEGORY
  // ========================================

  const handleCategoryChange = (value) => {
    if (value === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category: value });
    }

    setSearch("");
    setStatusFilter("All");
    setMessage("");
    closeForm();
  };

  // ========================================
  // ADD COURSE FORM
  // ========================================

  const openAddForm = () => {
    setEditingId(null);

    setForm({
      ...emptyForm,
      category:
        selectedCategory === "All"
          ? "Hartron Skill Centre"
          : selectedCategory,
    });

    setPdfError("");
    setMessage("");
    setShowForm(true);
  };

  // ========================================
  // EDIT COURSE FORM
  // ========================================

  const openEditForm = (course) => {
    setEditingId(course._id || course.id);

    setForm({
      name: course.name || "",
      category: course.category || "Hartron Skill Centre",
      duration: course.duration || "",
      fees: course.fees ?? "",
      description: course.description || "",
      skills: normalizeSkills(course.skills),
      status: course.status || "Active",
      pdf: course.pdf || null,
    });

    setPdfError("");
    setMessage("");
    setShowForm(true);
  };

  // ========================================
  // CLOSE FORM
  // ========================================

  function closeForm() {
    setShowForm(false);
    setEditingId(null);

    setForm({
      ...emptyForm,
      category:
        selectedCategory === "All"
          ? "Hartron Skill Centre"
          : selectedCategory,
    });

    setPdfError("");
  }

  // ========================================
  // INPUT CHANGE
  // ========================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ========================================
  // PDF UPLOAD
  // ========================================

  const handlePdfUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setPdfError("");

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setPdfError("Please select a valid PDF file.");
      event.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      setPdfError("PDF size must be less than 1 MB for now.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setForm((previous) => ({
        ...previous,
        pdf: {
          name: file.name,
          dataUrl: reader.result,
          size: file.size,
        },
      }));
    };

    reader.onerror = () => {
      setPdfError("Unable to read this PDF. Please try again.");
    };

    reader.readAsDataURL(file);

    event.target.value = "";
  };

  // ========================================
  // REMOVE PDF
  // ========================================

  const removePdf = () => {
    setForm((previous) => ({
      ...previous,
      pdf: null,
    }));

    setPdfError("");
  };

  // ========================================
  // ADD / UPDATE COURSE IN MONGODB
  // ========================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (saving) return;

    setMessage("");

    if (
      !form.name.trim() ||
      !form.category ||
      !form.duration.trim() ||
      !form.description.trim()
    ) {
      setMessage("Please fill in all required course details.");
      return;
    }

    let feeValue = null;

    if (form.fees !== "" && form.fees !== null) {
      feeValue = Number(form.fees);

      if (
        !Number.isFinite(feeValue) ||
        feeValue < 0 ||
        !Number.isInteger(feeValue)
      ) {
        setMessage(
          "Please enter a valid whole-number course fee or leave it blank for Contact."
        );

        return;
      }
    }

    const skillsArray = form.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter(Boolean);

    const payload = {
      name: form.name.trim(),

      category: normalizeCategory(form.category),

      duration: form.duration.trim(),

      fees: feeValue,

      description: form.description.trim(),

      skills: skillsArray,

      active: form.status === "Active",

      pdfName: form.pdf?.name || "",

      pdfData: form.pdf?.dataUrl || "",
    };

    try {
      setSaving(true);

      if (editingId !== null) {
        await api.put(
          `/api/courses/${editingId}`,
          payload
        );

        setMessage("Course updated successfully!");
      } else {
        await api.post(
          "/api/courses",
          payload
        );

        setMessage("Course added successfully!");
      }

      await loadCourses();

      closeForm();
    } catch (error) {
      console.error("Save Course Error:", error);

      setMessage(
        `Unable to save course: ${
          error.response?.data?.message ||
          error.message ||
          "Please try again."
        }`
      );
    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // DELETE COURSE FROM MONGODB
  // ========================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/api/courses/${id}`);

      setMessage("Course deleted successfully!");

      await loadCourses();
    } catch (error) {
      console.error("Delete Course Error:", error);

      setMessage(
        `Unable to delete course: ${
          error.response?.data?.message ||
          error.message ||
          "Please try again."
        }`
      );
    }
  };

  // ========================================
  // FILE SIZE
  // ========================================

  const formatFileSize = (bytes) => {
    if (!bytes) return "";

    return bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(0)} KB`
      : `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // ========================================
  // PDF URL
  // ========================================

  const getPdfUrl = (pdf) =>
    pdf?.dataUrl || pdf?.url || "";

  // ========================================
  // UI
  // ========================================

  return (
    <section className="manage-courses-page">
      {/* PAGE HEADING */}

      <div className="courses-page-heading">
        <div>
          <span className="admin-section-eyebrow">
            ACADEMIC MANAGEMENT
          </span>

          <h1>
            {selectedCategory === "All"
              ? "Manage Courses"
              : `Manage ${selectedCategory} Courses`}
          </h1>

          <p>
            Manage courses offered by Hartron, TechnoGlobe and SRCS.
          </p>
        </div>

        <button
          type="button"
          className="course-primary-button"
          onClick={openAddForm}
        >
          <Plus size={19} />
          Add New Course
        </button>
      </div>

      {/* CATEGORY SELECTOR */}

      <div className="course-category-grid">
        <button
          type="button"
          className={`course-category-card ${
            selectedCategory === "All" ? "course-category-selected" : ""
          }`}
          onClick={() => handleCategoryChange("All")}
        >
          <div className="course-category-icon">
            <BookOpen size={21} />
          </div>

          <div className="course-category-info">
            <span>All Categories</span>
            <strong>{courses.length} Courses</strong>
          </div>
        </button>

        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={`course-category-card ${
              selectedCategory === category
                ? "course-category-selected"
                : ""
            }`}
            onClick={() => handleCategoryChange(category)}
          >
            <div className="course-category-icon">
              <CategoryIconFor category={category} />
            </div>

            <div className="course-category-info">
              <span>{category}</span>
              <strong>{getCategoryCount(category)} Courses</strong>
            </div>
          </button>
        ))}
      </div>

      {/* STATISTICS */}

      <div className="course-stats-grid">
        <div className="course-stat-card">
          <div className="course-stat-icon">
            <BookOpen size={22} />
          </div>

          <div>
            <span>Total Courses</span>
            <h2>{totalCourses}</h2>
          </div>
        </div>

        <div className="course-stat-card">
          <div className="course-stat-icon">
            <GraduationCap size={23} />
          </div>

          <div>
            <span>Active Courses</span>
            <h2>{activeCourses}</h2>
          </div>
        </div>

        <div className="course-stat-card">
          <div className="course-stat-icon">
            <IndianRupee size={22} />
          </div>

          <div>
            <span>Average Course Fee</span>
            <h2>
              {coursesWithFees.length
                ? formatFee(averageFee)
                : "Contact"}
            </h2>
          </div>
        </div>
      </div>

      {/* FEEDBACK */}

      {message && (
        <div className="course-feedback" role="status">
          <CheckCircle2 size={18} />

          <span>{message}</span>

          <button
            type="button"
            aria-label="Dismiss message"
            onClick={() => setMessage("")}
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ADD / EDIT FORM */}

      {showForm && (
        <div className="course-form-card">
          <div className="course-form-heading">
            <div>
              <span className="admin-section-eyebrow">
                {editingId !== null ? "UPDATE COURSE" : "NEW COURSE"}
              </span>

              <h2>
                {editingId !== null ? "Edit Course" : "Add New Course"}
              </h2>
            </div>

            <button
              type="button"
              className="course-close-button"
              aria-label="Close form"
              onClick={closeForm}
            >
              <X size={21} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="course-form">
            <label>
              Course Name *

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Web Development"
                required
              />
            </label>

            <label>
              Institute / Category *

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Duration *

              <input
                name="duration"
                value={form.duration}
                onChange={handleChange}
                placeholder="e.g. 4 Months"
                required
              />
            </label>

            <label>
              Course Fee (₹)

              <input
                type="number"
                name="fees"
                min="0"
                step="1"
                value={form.fees}
                onChange={handleChange}
                placeholder="Leave blank for Contact"
              />

              <small>
                Leave this field empty if students should contact the centre for fees.
              </small>
            </label>

            <label>
              Course Status

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </label>

            <label className="course-description-field">
              Description *

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe what students will learn..."
                rows="4"
                required
              />
            </label>

            {/* SKILLS FIELD */}

            <label className="course-description-field">
              Skills You Will Learn

              <textarea
                name="skills"
                value={form.skills}
                onChange={handleChange}
                placeholder="e.g. HTML, CSS, JavaScript, React"
                rows="3"
              />

              <small>
                Enter multiple skills separated by commas.
              </small>
            </label>

            {/* PDF UPLOAD */}

            <div className="course-pdf-field">
              <div className="course-pdf-label">
                <div>
                  <strong>Course PDF</strong>
                  <span>
                    Upload the syllabus or course details PDF.
                  </span>
                </div>

                <FileText size={23} />
              </div>

              <label
                htmlFor="course-pdf-upload"
                className="course-pdf-upload-box"
              >
                <div className="course-pdf-upload-icon">
                  <FileUp size={25} />
                </div>

                <div>
                  <strong>
                    {form.pdf ? "Replace Course PDF" : "Upload Course PDF"}
                  </strong>

                  <span>
                    Click to browse PDF files (maximum 1 MB)
                  </span>
                </div>

                <Upload size={19} />
              </label>

              <input
                id="course-pdf-upload"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handlePdfUpload}
                hidden
              />

              {pdfError && (
                <p className="course-pdf-error">{pdfError}</p>
              )}

              {form.pdf && (
                <div className="course-selected-pdf">
                  <div className="course-selected-pdf-icon">
                    <FileText size={21} />
                  </div>

                  <div className="course-selected-pdf-info">
                    <strong>{form.pdf.name}</strong>

                    <span>
                      PDF Document
                      {form.pdf.size
                        ? ` · ${formatFileSize(form.pdf.size)}`
                        : ""}
                    </span>
                  </div>

                  {getPdfUrl(form.pdf) && (
                    <a
                      href={getPdfUrl(form.pdf)}
                      target="_blank"
                      rel="noreferrer"
                      title="Preview PDF"
                      className="course-pdf-icon-button"
                    >
                      <Eye size={17} />
                    </a>
                  )}

                  <button
                    type="button"
                    title="Remove PDF"
                    aria-label="Remove course PDF"
                    className="course-pdf-icon-button course-pdf-remove"
                    onClick={removePdf}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              )}

              <p className="course-pdf-note">
                You can upload, replace or remove this course's PDF whenever required.
              </p>
            </div>

            {/* FORM ACTIONS */}

            <div className="course-form-actions">
              <button
                type="button"
                className="course-secondary-button"
                onClick={closeForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="course-primary-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingId !== null
                    ? "Save Changes"
                    : "Add Course"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ALL COURSES */}

      <div className="courses-table-card">
        <div className="courses-table-heading">
          <div>
            <h2>
              {selectedCategory === "All"
                ? "All Courses"
                : `${selectedCategory} Courses`}
            </h2>

            <p>
              {totalCourses} courses in this category.
              Manage course details, fees, duration and PDFs.
            </p>
          </div>

          <div className="course-search-box">
            <Search size={18} />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search courses..."
              aria-label="Search courses"
            />
          </div>
        </div>

        {/* STATUS FILTER */}

        <div className="course-filter-row">
          <label>
            <span>Course Status</span>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </label>
        </div>

        {/* TABLE */}

        <div className="courses-table-wrapper">
          <table className="courses-table">
            <thead>
              <tr>
                <th>COURSE DETAILS</th>
                <th>CATEGORY</th>
                <th>DURATION</th>
                <th>FEE</th>
                <th>COURSE PDF</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="courses-empty-state">
                    Loading courses...
                  </td>
                </tr>
              ) : (
                filteredCourses.map((course) => {
                  const pdfUrl = getPdfUrl(course.pdf);

                  return (
                    <tr key={course.id}>
                      <td>
                        <div className="course-name-cell">
                          <div className="course-row-icon">
                            <BookOpen size={20} />
                          </div>

                          <div>
                            <strong>{course.name}</strong>
                            <span>{course.description}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="course-category-tag">
                          {course.category}
                        </span>
                      </td>

                      <td>
                        <span className="course-duration">
                          <Clock size={15} />
                          {course.duration || "Not set"}
                        </span>
                      </td>

                      <td className="course-fee">
                        {formatFee(course.fees)}
                      </td>

                      <td>
                        {pdfUrl ? (
                          <div className="course-table-pdf">
                            <FileText size={17} />

                            <a
                              href={pdfUrl}
                              target="_blank"
                              rel="noreferrer"
                              title="View course PDF"
                            >
                              View PDF
                            </a>

                            <a
                              href={pdfUrl}
                              download={course.pdf?.name || "course.pdf"}
                              title="Download course PDF"
                              aria-label={`Download ${course.name} PDF`}
                            >
                              <Download size={16} />
                            </a>
                          </div>
                        ) : (
                          <span className="course-no-pdf">
                            Not uploaded
                          </span>
                        )}
                      </td>

                      <td>
                        <span
                          className={`course-status ${
                            course.status === "Active"
                              ? "status-active"
                              : "status-inactive"
                          }`}
                        >
                          {course.status}
                        </span>
                      </td>

                      <td>
                        <div className="course-action-buttons">
                          <button
                            type="button"
                            className="course-edit-button"
                            title="Edit course"
                            aria-label={`Edit ${course.name}`}
                            onClick={() => openEditForm(course)}
                          >
                            <Pencil size={17} />
                          </button>

                          <button
                            type="button"
                            className="course-delete-button"
                            title="Delete course"
                            aria-label={`Delete ${course.name}`}
                            onClick={() => handleDelete(course.id)}
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}

              {!loading && filteredCourses.length === 0 && (
                <tr>
                  <td colSpan="7" className="courses-empty-state">
                    <BookOpen size={30} />

                    <strong>
                      {totalCourses === 0
                        ? "No courses added in this category"
                        : "No matching courses found"}
                    </strong>

                    <span>
                      {totalCourses === 0
                        ? "Click Add New Course to add the first course."
                        : "Try another search or change the status filter."}
                    </span>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="courses-table-footer">
          Showing {filteredCourses.length} of {totalCourses} courses
        </div>
      </div>
    </section>
  );
}

// ==========================================
// CATEGORY ICON COMPONENT
// ==========================================

function CategoryIconFor({ category }) {
  if (category === "Hartron Skill Centre") {
    return <GraduationCap size={21} />;
  }

  if (category === "TechnoGlobe") {
    return <Laptop size={21} />;
  }

  return <Layers3 size={21} />;
}

export default ManageCourses;
