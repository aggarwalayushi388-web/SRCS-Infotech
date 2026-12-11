
import { useCallback, useEffect, useRef, useState } from "react";

import {
  RefreshCw,
  Mail,
  Phone,
  CalendarDays,
  ClipboardList,
  BookOpen,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  Trash2,
  Search,
  Filter,
  X,
} from "lucide-react";

import api from "../api";

// =====================================
// COURSE CATEGORIES
// =====================================

const COURSES = [
  "Basic Computer Course",
  "MS Office & Excel",
  "Tally & Accounting",
  "Data Analytics",
  "Programming",
  "Web Development",
  "Other Enquiry",
];

const PAGE_LIMIT = 10;
const FETCH_LIMIT = 100;

const ManageEnquiries = () => {
  const [enquiries, setEnquiries] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const [courseFilter, setCourseFilter] = useState("");

  const [deletingId, setDeletingId] = useState(null);

  const [notice, setNotice] = useState("");
  const [deleteError, setDeleteError] = useState("");

  // Prevent older API requests from overwriting newer results
  const requestIdRef = useRef(0);

  // =====================================
  // SEARCH DEBOUNCE
  // =====================================

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // =====================================
  // FETCH CONTACT ENQUIRIES
  // =====================================

  const fetchEnquiries = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    try {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: "1",
        limit: String(FETCH_LIMIT),
      });

      // Only normal contact enquiries
      params.set("enquiryType", "contact");

      if (search) {
        params.set("search", search);
      }

      if (courseFilter) {
        params.set("course", courseFilter);
      }

      const requestUrl = `/api/enquiries?${params.toString()}`;

      console.log("Enquiry API Request:", requestUrl);
      console.log("Selected Course:", courseFilter);

      const response = await api.get(requestUrl);

      // Ignore outdated responses
      if (requestId !== requestIdRef.current) {
        return;
      }

      const receivedEnquiries = Array.isArray(response.enquiries)
        ? response.enquiries
        : [];

      // =====================================
      // FRONTEND EXACT TYPE AND COURSE FILTER
      // =====================================

      // Include old enquiries without enquiryType
      // and normal contact enquiries.
      // Exclude PDF enquiries.
      const contactEnquiries = receivedEnquiries.filter(
        (enquiry) =>
          !enquiry.enquiryType ||
          enquiry.enquiryType === "contact"
      );

      const filteredEnquiries = courseFilter
        ? contactEnquiries.filter((enquiry) => {
            return (
              typeof enquiry.course === "string" &&
              enquiry.course.trim() === courseFilter
            );
          })
        : contactEnquiries;

      console.log(
        "Returned Courses:",
        receivedEnquiries.map((item) => item.course)
      );

      console.log(
        "Filtered Enquiries:",
        filteredEnquiries.length
      );

      // Store only selected category enquiries
      setEnquiries(filteredEnquiries);

    } catch (err) {
      if (requestId !== requestIdRef.current) {
        return;
      }

      console.error("Fetch enquiries error:", err);

      setError(
        err.message || "Unable to load enquiries."
      );

      setEnquiries([]);

    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [search, courseFilter]);

  useEffect(() => {
    fetchEnquiries();

    return () => {
      // Invalidate previous request on dependency change/unmount
      requestIdRef.current += 1;
    };
  }, [fetchEnquiries]);

  // =====================================
  // CLIENT SIDE PAGINATION
  // =====================================

  const totalRecords = enquiries.length;

  const totalPages = Math.ceil(
    totalRecords / PAGE_LIMIT
  );

  const visibleEnquiries = enquiries.slice(
    (page - 1) * PAGE_LIMIT,
    page * PAGE_LIMIT
  );

  // =====================================
  // DELETE ENQUIRY
  // =====================================

  const handleDelete = async (enquiry) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the enquiry from ${enquiry.name}?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(enquiry._id);
      setDeleteError("");
      setNotice("");

      await api.delete(`/api/enquiries/${enquiry._id}`);

      setNotice("Enquiry deleted successfully.");

      setEnquiries((previous) =>
        previous.filter(
          (item) => item._id !== enquiry._id
        )
      );

      // Move to previous page if current page becomes empty
      if (
        visibleEnquiries.length === 1 &&
        page > 1
      ) {
        setPage((previous) => previous - 1);
      }

    } catch (err) {
      console.error("Delete enquiry error:", err);

      setDeleteError(
        err.message || "Unable to delete enquiry."
      );

    } finally {
      setDeletingId(null);
    }
  };

  // =====================================
  // CLEAR FILTERS
  // =====================================

  const clearFilters = () => {
    setSearchInput("");
    setSearch("");
    setCourseFilter("");
    setPage(1);
    setNotice("");
    setDeleteError("");
  };

  const hasFilters = Boolean(
    searchInput || search || courseFilter
  );

  // =====================================
  // FORMAT DATE - INDIA TIMEZONE
  // =====================================

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Date unavailable";
    }

    return parsedDate.toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // =====================================
  // UI
  // =====================================

  return (
    <div className="manage-enquiries">

      {/* HEADER */}

      <div className="enquiries-header">
        <div>
          <span className="enquiries-eyebrow">
            ADMINISTRATION
          </span>

          <h1>Student Enquiries</h1>

          <p>
            Manage and track student course enquiries.
          </p>
        </div>

        <button
          type="button"
          className="enquiries-refresh-btn"
          onClick={fetchEnquiries}
          disabled={loading}
        >
          <RefreshCw
            size={16}
            className={loading ? "spin" : ""}
          />

          Refresh
        </button>
      </div>

      {/* SUMMARY */}

      <div className="enquiries-summary">
        <div className="enquiries-summary-icon">
          <ClipboardList size={22} />
        </div>

        <div>
          <span>
            {hasFilters
              ? "Matching Enquiries"
              : "Total Enquiries"}
          </span>

          <strong>
            {loading ? "..." : totalRecords}
          </strong>
        </div>
      </div>

      {/* SEARCH AND FILTERS */}

      <div className="enquiries-filter-panel">

        <div className="enquiries-filter-heading">
          <div>
            <Filter size={18} />
            <h3>Search & Filters</h3>
          </div>

          {hasFilters && (
            <button
              type="button"
              className="enquiries-clear-btn"
              onClick={clearFilters}
            >
              <X size={15} />
              Clear Filters
            </button>
          )}
        </div>

        <div className="enquiries-search-row">

          {/* SEARCH */}

          <div className="enquiries-search-box">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search name, email or phone..."
              value={searchInput}
              onChange={(e) =>
                setSearchInput(e.target.value)
              }
            />

            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput("")}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* COURSE CATEGORY */}

          <select
            className="enquiries-course-select"
            value={courseFilter}
            onChange={(e) => {
              setCourseFilter(e.target.value);
              setPage(1);
              setNotice("");
              setDeleteError("");
            }}
          >
            <option value="">All Courses</option>

            {COURSES.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>

        </div>
      </div>

      {/* SUCCESS MESSAGE */}

      {notice && (
        <div className="enquiries-success">
          {notice}
        </div>
      )}

      {/* ERRORS */}

      {deleteError && (
        <div className="enquiries-error">
          <AlertCircle size={17} />
          {deleteError}
        </div>
      )}

      {error && (
        <div className="enquiries-error">
          <AlertCircle size={17} />
          {error}
        </div>
      )}

      {/* LIST HEADER */}

      <div className="enquiries-list-header">
        <h2>
          {courseFilter
            ? `${courseFilter} Enquiries`
            : "Enquiry Records"}
        </h2>

        <span>
          {loading
            ? "Loading..."
            : `${totalRecords} ${
                totalRecords === 1 ? "record" : "records"
              }`}
        </span>
      </div>

      {/* LOADING AND ENQUIRY LIST */}

      {loading ? (

        <div className="enquiries-state">
          <RefreshCw
            className="spin"
            size={28}
          />

          <p>Loading enquiries...</p>
        </div>

      ) : error ? (

        <div className="enquiries-state">
          <AlertCircle size={35} />

          <h3>Unable to load enquiries</h3>

          <p>Please refresh and try again.</p>

          <button
            type="button"
            className="enquiries-refresh-btn"
            onClick={fetchEnquiries}
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </div>

      ) : enquiries.length === 0 ? (

        <div className="enquiries-state">
          <ClipboardList size={35} />

          <h3>No enquiries found</h3>

          <p>
            {courseFilter
              ? `No enquiries found for ${courseFilter}.`
              : hasFilters
                ? "No enquiries match your search."
                : "Student enquiries will appear here."}
          </p>
        </div>

      ) : (

        <div className="enquiries-grid">

          {visibleEnquiries.map((enquiry) => (
            <article
              className="enquiry-card"
              key={enquiry._id}
            >

              {/* STUDENT DETAILS */}

              <div className="enquiry-card-top">

                <div className="enquiry-student-avatar">
                  {enquiry.name
                    ?.charAt(0)
                    ?.toUpperCase() || "S"}
                </div>

                <div className="enquiry-student-info">
                  <h3>{enquiry.name}</h3>

                  <span>
                    <CalendarDays size={14} />
                    {formatDate(enquiry.createdAt)}
                  </span>
                </div>

              </div>

              {/* CONTACT DETAILS */}

              <div className="enquiry-details">

                <div>
                  <Mail size={16} />

                  <a href={`mailto:${enquiry.email}`}>
                    {enquiry.email}
                  </a>
                </div>

                <div>
                  <Phone size={16} />

                  <a href={`tel:${enquiry.phone}`}>
                    {enquiry.phone}
                  </a>
                </div>

                <div>
                  <BookOpen size={16} />

                  <span>{enquiry.course}</span>
                </div>

              </div>

              {/* MESSAGE */}

              {enquiry.message && (
                <div className="enquiry-message">
                  <MessageSquare size={16} />

                  <p>{enquiry.message}</p>
                </div>
              )}

              {/* DELETE */}

              <div className="enquiry-actions">
                <button
                  type="button"
                  className="enquiry-delete-btn"
                  onClick={() => handleDelete(enquiry)}
                  disabled={deletingId === enquiry._id}
                >
                  <Trash2 size={16} />

                  {deletingId === enquiry._id
                    ? "Deleting..."
                    : "Delete Enquiry"}
                </button>
              </div>

            </article>
          ))}

        </div>
      )}

      {/* PAGINATION */}

      {!loading && !error && totalPages > 1 && (
        <div className="enquiries-pagination">

          <button
            type="button"
            onClick={() =>
              setPage((previous) =>
                Math.max(1, previous - 1)
              )
            }
            disabled={page <= 1}
          >
            <ChevronLeft size={17} />
            Previous
          </button>

          <span>
            Page <strong>{page}</strong> of{" "}
            <strong>{totalPages}</strong>
          </span>

          <button
            type="button"
            onClick={() =>
              setPage((previous) =>
                Math.min(totalPages, previous + 1)
              )
            }
            disabled={page >= totalPages}
          >
            Next
            <ChevronRight size={17} />
          </button>

        </div>
      )}

    </div>
  );
};

export default ManageEnquiries;
