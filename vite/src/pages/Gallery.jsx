
import { useEffect, useState } from "react";

import {
  Camera,
  ArrowUpRight,
  X,
} from "lucide-react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

// =====================================
// EXISTING STATIC GALLERY IMAGES
// =====================================

const staticGalleryItems = [
  {
    id: "static-1",
    title: "Modern Computer Lab",
    category: "Labs",
    image: "/lab 2.jpeg",
  },
  {
    id: "static-2",
    title: "Practical Learning",
    category: "Students",
    image: "/theroy.jpeg",
  },
  {
    id: "static-3",
    title: "Awards & Recognition",
    category: "Achievements",
    image: "/certifications.png",
  },
  {
    id: "static-4",
    title: "Classroom Learning",
    category: "Students",
    image: "/theory1.jpeg",
  },
  {
    id: "static-5",
    title: "Our Learning Space",
    category: "Campus",
    image: "/pic1.png",
  },
  {
    id: "static-6",
    title: "Student Activities",
    category: "Events",
    image: "/pic2.png",
  },
  {
    id: "static-7",
    title: "Computer Practice",
    category: "Labs",
    image: "/lab3.jpeg",
  },
  {
    id: "static-8",
    title: "Student Achievements",
    category: "Achievements",
    image: "/pic3.png",
  },
  {
    id: "static-9",
    title: "Advanced Computer Training",
    category: "Labs",
    image: "/students.jpeg",
  },
  {
    id: "static-10",
    title: "Students Learning Together",
    category: "Students",
    image: "/students2.jpeg",
  },
  {
    id: "static-11",
    title: "Our Campus",
    category: "Campus",
    image: "/office outlook.png",
  },
  {
    id: "static-12",
    title: "Practical Computer Session",
    category: "Labs",
    image: "/lab.jpeg",
  },
];

// =====================================
// GALLERY COMPONENT
// =====================================

function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const [selectedImage, setSelectedImage] = useState(null);

  const [databaseItems, setDatabaseItems] = useState([]);

  const [loading, setLoading] = useState(true);

  const [galleryError, setGalleryError] = useState("");

  // =====================================
  // FETCH IMAGES FROM MONGODB
  // =====================================

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        setLoading(true);
        setGalleryError("");

        const response = await fetch(
          `${API_URL}/api/gallery`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load gallery."
          );
        }

        const uploadedImages = (data.gallery || []).map(
          (item) => ({
            id: item._id,
            title: item.title,
            category: item.category,
            image: item.image,
          })
        );

        setDatabaseItems(uploadedImages);
      } catch (error) {
        console.error("Gallery Error:", error.message);

        setGalleryError(
          "New gallery images could not be loaded. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  // =====================================
  // COMBINE STATIC + DATABASE IMAGES
  // =====================================

  const galleryItems = [
    ...databaseItems,
    ...staticGalleryItems,
  ];

  // =====================================
  // DYNAMIC CATEGORIES
  // =====================================

  const categories = [
    "All",
    ...new Set(
      galleryItems.map((item) => item.category)
    ),
  ];

  // =====================================
  // FILTER IMAGES
  // =====================================

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(
          (item) => item.category === activeCategory
        );

  // =====================================
  // UI
  // =====================================

  return (
    <main className="srcs-gallery-page">

      {/* GALLERY HERO */}

      <section className="srcs-gallery-hero">
        <div className="srcs-gallery-hero-content">

          <span className="srcs-gallery-eyebrow">
            <Camera size={16} />
            OUR INSTITUTE IN PICTURES
          </span>

          <h1>
            Moments That <span>Inspire.</span>
            <br />
            Memories That <span>Stay.</span>
          </h1>

          <p>
            Explore the vibrant learning environment of SRCS Infotech —
            from practical sessions and student activities to achievements
            and everyday campus moments.
          </p>

          <a
            href="#gallery-collection"
            className="srcs-gallery-btn"
          >
            Explore Our Gallery
            <ArrowUpRight size={18} />
          </a>

          <div className="srcs-gallery-hero-bottom">
            <span></span>
            <small>LEARN · PRACTICE · GROW</small>
            <span></span>
          </div>

        </div>

        <div className="srcs-gallery-hero-shape shape-one"></div>
        <div className="srcs-gallery-hero-shape shape-two"></div>
      </section>

      {/* GALLERY COLLECTION */}

      <section
        className="srcs-gallery-collection"
        id="gallery-collection"
      >

        <div className="srcs-gallery-heading">
          <span>CAPTURED MOMENTS</span>

          <h2>Our Gallery</h2>

          <p>
            A glimpse of the learning environment and experiences
            that make SRCS Infotech special.
          </p>
        </div>

        {/* FILTERS */}

        <div className="srcs-gallery-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* LOADING */}

        {loading && (
          <p className="srcs-gallery-empty">
            Loading gallery images...
          </p>
        )}

        {/* DATABASE ERROR */}

        {!loading && galleryError && (
          <p className="srcs-gallery-empty">
            {galleryError}
          </p>
        )}

        {/* IMAGE GRID */}

        <div className="srcs-gallery-grid">

          {filteredItems.map((item) => (
            <button
              type="button"
              className="srcs-gallery-card"
              key={item.id}
              onClick={() => setSelectedImage(item)}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="srcs-gallery-card-overlay">

                <div>
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>

                <span className="srcs-gallery-view-icon">
                  <ArrowUpRight size={20} />
                </span>

              </div>
            </button>
          ))}

        </div>

        {filteredItems.length === 0 && !loading && (
          <p className="srcs-gallery-empty">
            No images available in this category yet.
          </p>
        )}

      </section>

      {/* IMAGE PREVIEW / LIGHTBOX */}

      {selectedImage && (
        <div
          className="srcs-gallery-lightbox"
          onClick={() => setSelectedImage(null)}
          role="presentation"
        >

          <button
            type="button"
            className="srcs-gallery-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            <X size={25} />
          </button>

          <div
            className="srcs-gallery-preview"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
            />

            <div className="srcs-gallery-preview-caption">
              <span>{selectedImage.category}</span>
              <h3>{selectedImage.title}</h3>
            </div>

          </div>
        </div>
      )}

    </main>
  );
}

export default Gallery;
