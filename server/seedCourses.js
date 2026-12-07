
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Course = require("./models/Course");

// =====================================
// ALL 16 DEFAULT COURSES
// =====================================

const defaultCourses = [

  // =====================================
  // HARTRON SKILL CENTRE (4)
  // =====================================

  {
    name: "Advanced Course in Computer Application",
    category: "Hartron Skill Centre",
    duration: "1 Year",
    fees: 20000,
    level: "5",
    description:
      "Develop advanced computer application skills for academic and professional work.",
    skills: [
      "Advanced MS Word, Excel & PowerPoint",
      "Database Management",
      "Programming Fundamentals",
      "Web Technology Basics",
      "Practical Computer Projects",
    ],
    active: true,
    pdfName: "advanced-computer-application.pdf",
    pdfData: "/pdf/advanced-computer-application.pdf",
  },

  {
    name: "Course in Computer Application",
    category: "Hartron Skill Centre",
    duration: "1 Year",
    fees: 20000,
    level: "4",
    description:
      "Build essential computer application skills for everyday and office-related tasks.",
    skills: [
      "Computer Fundamentals",
      "Windows & File Management",
      "MS Word",
      "MS Excel & PowerPoint",
      "Internet & Email",
    ],
    active: true,
    pdfName: "computer-application.pdf",
    pdfData: "/pdf/computer-application.pdf",
  },

  {
    name: "Fundamentals of Computer",
    category: "Hartron Skill Centre",
    duration: "3 Months",
    fees: null,
    level: "3",
    description:
      "Build a foundation in computer knowledge and essential digital skills.",
    skills: [
      "Introduction to Computers",
      "Computer Hardware & Software Basics",
      "Windows & File Management",
      "MS Office Fundamentals",
      "Internet & Email",
    ],
    active: true,
    pdfName: "fundamentals-of-computer.pdf",
    pdfData: "/pdf/fundamentals-of-computer.pdf",
  },

  {
    name: "Certificate Course in Computer Basics and Accounting",
    category: "Hartron Skill Centre",
    duration: "6 Months",
    fees: 10000,
    level: "3",
    description:
      "Learn basic computer operations along with essential accounting and business skills.",
    skills: [
      "Computer Fundamentals",
      "MS Word & Excel",
      "Accounting Principles",
      "Tally Fundamentals",
      "Basic Billing & Financial Records",
    ],
    active: true,
    pdfName: "computer-basics-accounting.pdf",
    pdfData: "/pdf/computer-basics-accounting.pdf",
  },

  // =====================================
  // TECHNOGLOBE (7)
  // =====================================

  {
    name: "Web Development",
    category: "TechnoGlobe",
    duration: "4 Months",
    fees: 40000,
    description:
      "Learn to create modern and responsive websites using frontend and backend technologies.",
    skills: [
      "HTML & CSS",
      "JavaScript",
      "React.js",
      "Node.js Basics",
      "Responsive Website Design",
      "Practical Website Projects",
    ],
    active: true,
    pdfName: "web-development.pdf",
    pdfData: "/pdf/web-development.pdf",
  },

  {
    name: "Digital Marketing",
    category: "TechnoGlobe",
    duration: "3 Months",
    fees: 40000,
    description:
      "Understand online marketing strategies, social media, SEO and digital promotion.",
    skills: [
      "SEO Basics",
      "Social Media Marketing",
      "Content Marketing",
      "Google Ads Basics",
      "Digital Promotion",
    ],
    active: true,
    pdfName: "digital-marketing.pdf",
    pdfData: "/pdf/digital-marketing.pdf",
  },

  {
    name: "Data Analytics",
    category: "TechnoGlobe",
    duration: "3 Months",
    fees: 40000,
    description:
      "Learn how to work with data, create reports and understand useful business insights.",
    skills: [
      "Excel",
      "Data Cleaning",
      "Power BI Basics",
      "Data Visualization",
      "Report Preparation",
    ],
    active: true,
    pdfName: "data-analytics.pdf",
    pdfData: "/pdf/data-analytics.pdf",
  },

  {
    name: "Graphic Designing",
    category: "TechnoGlobe",
    duration: "3 Months",
    fees: 40000,
    description:
      "Explore visual design concepts and learn to create digital graphics.",
    skills: [
      "Design Principles",
      "Typography",
      "Color Theory",
      "Digital Graphics",
      "Design Projects",
    ],
    active: true,
    pdfName: "graphic-designing.pdf",
    pdfData: "/pdf/graphic-designing.pdf",
  },

  {
    name: "Data Science",
    category: "TechnoGlobe",
    duration: "4 Months",
    fees: 40000,
    description:
      "Get introduced to data science concepts, programming and data-based problem solving.",
    skills: [
      "Python Basics",
      "Data Handling",
      "Statistics Basics",
      "Data Analysis",
      "Introduction to Machine Learning",
    ],
    active: true,
    pdfName: "data-science.pdf",
    pdfData: "/pdf/data-science.pdf",
  },

  {
    name: "Cyber Security",
    category: "TechnoGlobe",
    duration: "3 Months",
    fees: 40000,
    description:
      "Understand digital safety, security fundamentals and responsible online practices.",
    skills: [
      "Security Fundamentals",
      "Network Basics",
      "Online Safety",
      "Risk Awareness",
      "Digital Protection",
    ],
    active: true,
    pdfName: "cyber-security.pdf",
    pdfData: "/pdf/cyber-security.pdf",
  },

  {
    name: "Web Designing",
    category: "TechnoGlobe",
    duration: "2 Months",
    fees: 40000,
    description:
      "Learn the fundamentals of designing attractive and user-friendly websites.",
    skills: [
      "HTML",
      "CSS",
      "Responsive Design",
      "Website Layouts",
      "Basic Website Projects",
    ],
    active: true,
    pdfName: "web-designing.pdf",
    pdfData: "/pdf/web-designing.pdf",
  },

  // =====================================
  // SRCS (5)
  // =====================================

  {
    name: "Data Analytics",
    category: "SRCS",
    duration: "4 Months",
    fees: 6000,
    level: "Beginner to Advanced",
    description:
      "Learn to organize, analyze and visualize data to understand business information and make better decisions.",
    skills: [
      "Introduction to Data Analytics",
      "MS Excel & Data Management",
      "Data Cleaning and Analysis",
      "Data Visualization",
      "Reports and Dashboards",
    ],
    active: true,
    pdfName: "data-analytics.pdf",
    pdfData: "/pdf/data-analytics.pdf",
  },

  {
    name: "Tally Prime",
    category: "SRCS",
    duration: "2 Months",
    fees: null,
    level: "Beginner to Advanced",
    description:
      "Learn accounting, GST, inventory and business management using Tally Prime.",
    skills: [
      "Introduction to Accounting",
      "Company Creation & Configuration",
      "Voucher Entry & Ledger Management",
      "GST and Taxation",
      "Inventory Management & Reports",
    ],
    active: true,
    pdfName: "",
    pdfData: "",
  },

  {
    name: "Advanced Excel",
    category: "SRCS",
    duration: "2 Months",
    fees: null,
    level: "Beginner to Advanced",
    description:
      "Develop advanced spreadsheet skills to organize information, perform calculations and prepare professional reports.",
    skills: [
      "Advanced Excel Functions",
      "Logical and Lookup Functions",
      "Data Sorting and Filtering",
      "Pivot Tables and Charts",
      "Data Analysis and Reports",
    ],
    active: true,
    pdfName: "",
    pdfData: "",
  },

  {
    name: "Computer Basic",
    category: "SRCS",
    duration: "2 Months",
    fees: null,
    level: "Beginner",
    description:
      "Build a strong foundation in computer knowledge, office applications and everyday digital skills.",
    skills: [
      "Introduction to Computers",
      "Windows Operating System",
      "MS Word Basics",
      "Internet and Email",
      "Basic Computer Applications",
    ],
    active: true,
    pdfName: "",
    pdfData: "",
  },

  {
    name: "Industrial Accounting",
    category: "SRCS",
    duration: "3 Months",
    fees: null,
    level: "Beginner to Advanced",
    description:
      "Understand practical accounting concepts and financial management used in business operations.",
    skills: [
      "Accounting Fundamentals",
      "Financial Transactions",
      "Ledger and Journal Entries",
      "GST and Taxation Basics",
      "Financial Statements",
    ],
    active: true,
    pdfName: "",
    pdfData: "",
  },
];

// =====================================
// SEED ONLY MISSING COURSES
// EXISTING ADMIN DATA IS NOT UPDATED
// =====================================

const seedCourses = async () => {
  try {
    await connectDB();

    let insertedCount = 0;
    let skippedCount = 0;

    for (const courseData of defaultCourses) {
      const existingCourse = await Course.findOne({
        name: courseData.name,
        category: courseData.category,
      });

      if (existingCourse) {
        console.log(
          `Skipped existing course: ${courseData.name} (${courseData.category})`
        );

        skippedCount++;
        continue;
      }

      await Course.create(courseData);

      console.log(
        `Added course: ${courseData.name} (${courseData.category})`
      );

      insertedCount++;
    }

    console.log("\n=================================");
    console.log("COURSE SEEDING COMPLETED");
    console.log("=================================");
    console.log(`Total in seed file: ${defaultCourses.length}`);
    console.log(`New courses added: ${insertedCount}`);
    console.log(`Existing courses skipped: ${skippedCount}`);
    console.log("=================================\n");

  } catch (error) {
    console.error("Course Seeding Failed:", error);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
};

seedCourses();
