
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// PUBLIC PAGES
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Testimonials from "./pages/Testimonials";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

// INSTITUTE PAGES
import Hartron from "./hartron/Hartron";
import SRCS from "./Srcs/SRCS";
import Technoglobe from "./technoglobe/Technoglobe";

// ADMIN COMPONENTS
import AdminLogin from "./admin/AdminLogin";
import AdminLayout from "./admin/AdminLayout";
import Dashboard from "./admin/Dashboard";
import ManageCourses from "./admin/ManageCourses";
import ManageEnquiries from "./admin/ManageEnquiries";
import ManagePdfEnquiries from "./admin/ManagePdfEnquiries";
import ManageGallery from "./admin/ManageGallery";
import ManageTestimonials from "./admin/ManageTestimonials";
import AdminSettings from "./admin/AdminSettings";

import "./App.css";

// =====================================
// FLOATING WHATSAPP BUTTON
// =====================================

function FloatingWhatsApp() {
  const phoneNumber = "919541641631";

  const message =
    "Hello SRCS Infotech, I want to know more about your courses.";

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      className="srcs-whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SRCS Infotech on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <img
        src="https://cdn.simpleicons.org/whatsapp/FFFFFF"
        alt="WhatsApp"
        className="srcs-whatsapp-icon"
      />
    </a>
  );
}

// =====================================
// PUBLIC WEBSITE LAYOUT
// =====================================

function PublicLayout() {
  return (
    <div className="srcs-app">
      <Navbar />

      <div className="srcs-public-content">
        <Routes>
          {/* MAIN PAGES */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />

          {/* INSTITUTE PAGES */}
          <Route path="/hartron" element={<Hartron />} />
          <Route path="/technoglobe" element={<Technoglobe />} />
          <Route path="/srcs" element={<SRCS />} />

          {/* OTHER PAGES */}
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />

          {/* CERTIFICATIONS REDIRECT */}
          <Route
            path="/certifications"
            element={<Navigate to="/gallery" replace />}
          />

          {/* 404 PAGE */}
          <Route
            path="*"
            element={
              <div className="srcs-not-found">
                <h1>404</h1>
                <p>Page not found.</p>
              </div>
            }
          />
        </Routes>
      </div>

      <Footer />

      {/* FLOATING WHATSAPP BUTTON */}
      <FloatingWhatsApp />
    </div>
  );
}

// =====================================
// MAIN APP
// =====================================

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC WEBSITE */}
        <Route path="/*" element={<PublicLayout />} />

        {/* ADMIN LOGIN */}
        <Route path="/admin" element={<AdminLogin />} />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin/dashboard"
          element={<AdminLayout />}
        >
          {/* DASHBOARD HOME */}
          <Route index element={<Dashboard />} />

          {/* MANAGE COURSES */}
          <Route
            path="courses"
            element={<ManageCourses />}
          />

          {/* STUDENT ENQUIRIES */}
          <Route
            path="enquiries"
            element={<ManageEnquiries />}
          />

          {/* PDF ENQUIRIES */}
          <Route
            path="pdf-enquiries"
            element={<ManagePdfEnquiries />}
          />

          {/* MANAGE GALLERY */}
          <Route
            path="gallery"
            element={<ManageGallery />}
          />

          {/* MANAGE TESTIMONIALS */}
          <Route
            path="testimonials"
            element={<ManageTestimonials />}
          />

          {/* ADMIN SETTINGS */}
          <Route
            path="settings"
            element={<AdminSettings />}
          />
        </Route>

        {/* OLD ADMIN URL REDIRECTS */}
        <Route
          path="/admin/courses"
          element={
            <Navigate
              to="/admin/dashboard/courses"
              replace
            />
          }
        />

        <Route
          path="/admin/brochures"
          element={
            <Navigate
              to="/admin/dashboard/brochures"
              replace
            />
          }
        />

        <Route
          path="/admin/gallery"
          element={
            <Navigate
              to="/admin/dashboard/gallery"
              replace
            />
          }
        />

        <Route
          path="/admin/testimonials"
          element={
            <Navigate
              to="/admin/dashboard/testimonials"
              replace
            />
          }
        />

        <Route
          path="/admin/settings"
          element={
            <Navigate
              to="/admin/dashboard/settings"
              replace
            />
          }
        />

        {/* ADMIN 404 */}
        <Route
          path="/admin/*"
          element={
            <div className="srcs-not-found">
              <h1>404</h1>
              <p>Admin page not found.</p>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
