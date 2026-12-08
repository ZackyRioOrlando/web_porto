import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import "./App.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // SCROLL PROGRESS BAR
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // ACTIVE NAVIGATION
  useEffect(() => {
    const sections = document.querySelectorAll(
      "#home, #about, #skills, #projects, #contact",
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* SCROLL PROGRESS BAR */}
      <motion.div className="scroll-progress" style={{ scaleX }} />

      {/* Navbar */}
      <motion.nav
        className="navbar"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <a href="#home" className="logo">
          ZACKY.
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <a
              href="#home"
              className={activeSection === "home" ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className={activeSection === "about" ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className={activeSection === "skills" ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className={activeSection === "projects" ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className={activeSection === "contact" ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        {/* Background Glow */}
        <div className="hero-glow"></div>

        {/* Left Content */}
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-badge" variants={itemVariants}>
            <span className="status-dot"></span>
            Informatics Engineering Student
          </motion.div>

          <motion.p className="greeting" variants={itemVariants}>
            HELLO, I'M
          </motion.p>

          <motion.h1 variants={itemVariants}>
            Zacky Rio
            <br />
            <span>Orlando.</span>
          </motion.h1>

          <motion.h2 variants={itemVariants}>
            Software Engineering & Data Analytics
          </motion.h2>

          <motion.p className="hero-description" variants={itemVariants}>
            Mahasiswa D4 Teknik Informatika di Politeknik Negeri Malang yang
            memiliki ketertarikan dalam pengembangan software, data analytics,
            dan machine learning.
          </motion.p>

          <motion.div className="hero-buttons" variants={itemVariants}>
            <motion.a
              href="#projects"
              className="btn-primary"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Projects <span>↗</span>
            </motion.a>

            <motion.a
              href="#contact"
              className="btn-secondary"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>

          <motion.div className="hero-location" variants={itemVariants}>
            <span>⌖</span> Pasuruan, Indonesia
          </motion.div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 1,
            delay: 0.4,
            ease: "easeOut",
          }}
        >
          <motion.div
            className="floating-tag tag-one"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span>⚡</span> Problem Solver
          </motion.div>

          <div className="profile-card">
            <div className="card-top">
              <span>PORTFOLIO / 2026</span>
              <span className="card-dot"></span>
            </div>

            <div className="profile-photo">
              <img
                src="/images/fotoProfil.jpeg"
                alt="Foto profil Zacky Rio Orlando"
              />
            </div>

            <div className="profile-info">
              <h3>Zacky Rio Orlando</h3>
              <p>Informatics Engineering</p>
            </div>

            <div className="profile-divider"></div>

            <div className="profile-tech">
              <span>Java</span>
              <span>Python</span>
              <span>React</span>
              <span>SQL</span>
            </div>
          </div>

          <motion.div
            className="floating-tag tag-two"
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span>⌘</span> Building & Learning
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <motion.section
        id="about"
        className="about-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="about-container">
          {/* Left Content */}
          <div className="about-content">
            <p className="section-label">GET TO KNOW ME</p>

            <h2>
              About <span>Me.</span>
            </h2>

            <p className="about-description">
              Halo! Saya Zacky Rio Orlando, mahasiswa D4 Teknik Informatika di
              Politeknik Negeri Malang angkatan 2024. Saya memiliki ketertarikan
              dalam pengembangan aplikasi, pengolahan data, dan teknologi
              machine learning. Saya senang mempelajari teknologi baru,
              mengembangkan kemampuan teknis, serta membangun solusi melalui
              proyek-proyek akademik.
            </p>

            <p className="about-description">
              Bagi saya, setiap proyek merupakan kesempatan untuk belajar,
              mengasah kemampuan, dan mengembangkan pengalaman di bidang
              teknologi informasi.
            </p>

            <a href="#contact" className="about-link">
              Let's work together <span>↗</span>
            </a>
          </div>

          {/* Right Information */}
          <div className="about-details">
            <motion.div className="about-card" whileHover={{ y: -5 }}>
              <div className="about-card-icon">🎓</div>
              <div>
                <p className="about-card-label">EDUCATION</p>
                <h3>Politeknik Negeri Malang</h3>
                <p>D4 Teknik Informatika</p>
                <span>2024 — Sekarang</span>
              </div>
            </motion.div>

            <motion.div className="about-card" whileHover={{ y: -5 }}>
              <div className="about-card-icon">💻</div>
              <div>
                <p className="about-card-label">INTERESTS</p>
                <h3>Technology & Development</h3>
                <p>Software Engineering</p>
                <p>Data Analytics & Machine Learning</p>
              </div>
            </motion.div>

            <motion.div className="about-card" whileHover={{ y: -5 }}>
              <div className="about-card-icon">📍</div>
              <div>
                <p className="about-card-label">LOCATION</p>
                <h3>Pasuruan, Indonesia</h3>
                <p>Based in East Java</p>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        id="skills"
        className="skills-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="skills-header">
          <p className="section-label">KEAHLIAN SAYA</p>
          <h2>
            Technical <span>Skills.</span>
          </h2>
          <p>
            Teknologi dan alat yang saya gunakan untuk mengembangkan aplikasi,
            mengelola data, dan mempelajari berbagai teknologi.
          </p>
        </div>

        <div className="skills-grid">
          {/* Programming Languages */}
          <motion.div
            className="skill-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="skill-card-header">
              <span className="skill-icon">⌨</span>
              <span className="skill-number">01</span>
            </div>

            <h3>Programming Languages</h3>
            <p>
              Bahasa yang digunakan untuk membuat program dan mengembangkan
              aplikasi.
            </p>

            <div className="skill-tags">
              <span>Java</span>
              <span>Python</span>
              <span>JavaScript</span>
              <span>PHP</span>
            </div>
          </motion.div>

          {/* Web Development */}
          <motion.div
            className="skill-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="skill-card-header">
              <span className="skill-icon">⌘</span>
              <span className="skill-number">02</span>
            </div>

            <h3>Web Development</h3>
            <p>
              Teknologi yang digunakan untuk membangun dan mengembangkan
              aplikasi web.
            </p>

            <div className="skill-tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Laravel</span>
            </div>
          </motion.div>

          {/* Database & Tools */}
          <motion.div
            className="skill-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="skill-card-header">
              <span className="skill-icon">▤</span>
              <span className="skill-number">03</span>
            </div>

            <h3>Database & Tools</h3>
            <p>
              Teknologi dan alat untuk mengelola basis data serta mendukung
              proses pengembangan.
            </p>

            <div className="skill-tags">
              <span>SQL</span>
              <span>MySQL</span>
              <span>PostgreSQL</span>
              <span>Git</span>
              <span>GitHub</span>
            </div>
          </motion.div>

          {/* Data & Machine Learning */}
          <motion.div
            className="skill-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="skill-card-header">
              <span className="skill-icon">⌁</span>
              <span className="skill-number">04</span>
            </div>

            <h3>Data & Machine Learning</h3>
            <p>
              Teknologi untuk mengolah data dan mengembangkan sistem cerdas.
            </p>

            <div className="skill-tags">
              <span>Business Intelligence</span>
              <span>ETL</span>
              <span>Machine Learning</span>
              <span>Computer Vision</span>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        id="projects"
        className="projects-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="projects-header">
          <div>
            <p className="section-label">PROYEK PILIHAN SAYA</p>

            <h2>
              Proyek <span>Unggulan.</span>
            </h2>

            <p>
              Kumpulan proyek akademik dan pribadi yang menggambarkan kemampuan
              teknis serta proses belajar saya.
            </p>
          </div>
        </div>

        <div className="projects-grid">
          {/* Project 1 */}
          <motion.article
            className="project-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="project-preview banana-preview">
              <span className="project-index">01 / MACHINE LEARNING</span>
              <div className="preview-content">
                <span className="preview-icon">🍌</span>
                <h3>BananaGrading</h3>
                <p>Banana Quality Classification</p>
              </div>
              <span className="preview-label">AI PROJECT</span>
            </div>

            <div className="project-info">
              <div className="project-category">
                MACHINE LEARNING · MOBILE APPLICATION
              </div>

              <h3>BananaGrading</h3>

              <p>
                Aplikasi mobile untuk melakukan klasifikasi kualitas pisang
                menggunakan pendekatan Machine Learning dan Computer Vision.
                Backend dibangun menggunakan FastAPI dan diintegrasikan dengan
                Flutter.
              </p>

              <div className="project-tags">
                <span>Python</span>
                <span>FastAPI</span>
                <span>Flutter</span>
                <span>Random Forest</span>
                <span>OpenCV</span>
              </div>

              <div className="project-footer">
                <span>Academic Project</span>
                <button
                  className="project-detail-button"
                  onClick={() =>
                    setSelectedProject({
                      title: "BananaGrading",
                      category: "Machine Learning · Mobile Application",
                      description:
                        "Aplikasi mobile untuk mengklasifikasikan kualitas pisang menggunakan Machine Learning dan Computer Vision.",
                      details:
                        "Backend menggunakan FastAPI dengan model Random Forest dan pengolahan citra menggunakan OpenCV. Aplikasi mobile dikembangkan menggunakan Flutter untuk menghubungkan pengguna dengan layanan prediksi.",
                      technologies: [
                        "Python",
                        "FastAPI",
                        "Flutter",
                        "Random Forest",
                        "OpenCV",
                      ],
                      images: [
                        "/images/projects/bananagrading-1.jpeg",
                        "/images/projects/bananagrading-2.jpeg",
                      ],
                    })
                  }
                >
                  Lihat Detail ↗
                </button>
              </div>
            </div>
          </motion.article>

          {/* Project 2 */}
          <motion.article
            className="project-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="project-preview bi-preview">
              <span className="project-index">02 / DATA ENGINEERING</span>
              <div className="preview-content">
                <span className="preview-icon">▥</span>
                <h3>Business Intelligence</h3>
                <p>ETL & Data Warehouse</p>
              </div>
              <span className="preview-label">DATA PROJECT</span>
            </div>

            <div className="project-info">
              <div className="project-category">
                BUSINESS INTELLIGENCE · DATA WAREHOUSE
              </div>

              <h3>Business Intelligence</h3>

              <p>
                Proyek pengolahan data melalui proses ETL menggunakan Pentaho
                Spoon serta perancangan Data Warehouse dengan skema Star Schema
                untuk mendukung analisis data.
              </p>

              <div className="project-tags">
                <span>Pentaho Spoon</span>
                <span>ETL</span>
                <span>SQL</span>
                <span>Star Schema</span>
              </div>

              <div className="project-footer">
                <span>Academic Project</span>
                <button
                  className="project-detail-button"
                  onClick={() =>
                    setSelectedProject({
                      title: "Business Intelligence",
                      category: "Business Intelligence · Data Warehouse",
                      description:
                        "Proyek pengolahan data melalui proses ETL dan perancangan Data Warehouse untuk mendukung kebutuhan analisis data.",
                      details:
                        "Proses ETL dilakukan menggunakan Pentaho Spoon. Data Warehouse dirancang menggunakan skema Star Schema untuk membantu penyimpanan dan analisis data.",
                      technologies: [
                        "Pentaho Spoon",
                        "ETL",
                        "SQL",
                        "Data Warehouse",
                        "Star Schema",
                      ],
                    })
                  }
                >
                  Lihat Detail ↗
                </button>
              </div>
            </div>
          </motion.article>

          {/* Project 3 */}
          <motion.article
            className="project-card"
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <div className="project-preview rental-preview">
              <span className="project-index">03 / WEB DEVELOPMENT</span>
              <div className="preview-content">
                <span className="preview-icon">🚘</span>
                <h3>Car Rental Website</h3>
                <p>Vehicle Rental Management</p>
              </div>
              <span className="preview-label">WEB PROJECT</span>
            </div>

            <div className="project-info">
              <div className="project-category">
                WEB DEVELOPMENT · APPLICATION
              </div>

              <h3>Web Rental Mobil</h3>

              <p>
                Pengembangan aplikasi web rental mobil menggunakan Laravel.
                Fitur yang dikerjakan meliputi autentikasi login, logout, serta
                halaman daftar mobil.
              </p>

              <div className="project-tags">
                <span>PHP</span>
                <span>Laravel</span>
                <span>MySQL</span>
                <span>HTML</span>
                <span>CSS</span>
              </div>

              <div className="project-footer">
                <span>Academic Project</span>
                <button
                  className="project-detail-button"
                  onClick={() =>
                    setSelectedProject({
                      title: "Web Rental Mobil",
                      category: "Web Development · Application",
                      description:
                        "Aplikasi web rental mobil yang dikembangkan menggunakan framework Laravel.",
                      details:
                        "Kontribusi dalam proyek ini meliputi implementasi fitur autentikasi login, logout, serta pengembangan halaman daftar mobil.",
                      technologies: ["PHP", "Laravel", "MySQL", "HTML", "CSS"],
                      images: [
                        "/images/projects/rental-mobil-1.jpg",
                        "/images/projects/rental-mobil-2.png",
                      ],
                    })
                  }
                >
                  Lihat Detail ↗
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </motion.section>

      {/* PROJECT DETAIL MODAL */}
      {selectedProject && (
        <motion.div
          className="project-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            className="project-modal"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              className="project-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Tutup detail proyek"
            >
              ✕
            </button>

            <p className="section-label">DETAIL PROYEK</p>

            <h2 id="project-modal-title">{selectedProject.title}</h2>

            <p className="project-modal-category">{selectedProject.category}</p>

            <div className="project-modal-divider"></div>

            {/* PROJECT IMAGES */}
            <h3>Dokumentasi Proyek</h3>

            <div className="project-modal-images">
              {selectedProject.images?.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${selectedProject.title} - Dokumentasi ${index + 1}`}
                  loading="lazy"
                  onClick={() => setPreviewImage(image)}
                />
              ))}
            </div>

            <h3>Tentang Proyek</h3>
            <p>{selectedProject.description}</p>

            <h3>Detail Pengembangan</h3>
            <p>{selectedProject.details}</p>

            <h3>Teknologi yang Digunakan</h3>

            <div className="project-tags">
              {selectedProject.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <button
              className="project-modal-button"
              onClick={() => setSelectedProject(null)}
            >
              Tutup Detail
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Contact Section */}
      <motion.section
        id="contact"
        className="contact-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="contact-container">
          {/* Contact Header */}
          <div className="contact-header">
            <p className="section-label">HUBUNGI SAYA</p>

            <h2>
              Let's Work <span>Together.</span>
            </h2>

            <p>
              Saya terbuka untuk kesempatan magang, kolaborasi, dan pengalaman
              baru di bidang teknologi informasi. Jangan ragu untuk menghubungi
              saya!
            </p>
          </div>

          {/* Email */}
          <motion.a
            href="mailto:zackyrio555@gmail.com"
            className="contact-email"
            whileHover={{ y: -5 }}
          >
            <div className="email-icon">✉</div>

            <div className="email-content">
              <span className="contact-label">EMAIL SAYA</span>
              <h3>zackyrio555@gmail.com</h3>
            </div>

            <span className="contact-arrow">↗</span>
          </motion.a>

          {/* Social Links */}
          <div className="social-grid">
            <motion.a
              href="https://www.linkedin.com/in/zacky-rio-orlando/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
              whileHover={{ y: -5 }}
            >
              <span className="social-icon">in</span>
              <div>
                <h3>LinkedIn</h3>
                <p>Connect with me</p>
              </div>
              <span className="social-arrow">↗</span>
            </motion.a>

            <motion.a
              href="https://github.com/ZackyRioOrlando"
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
              whileHover={{ y: -5 }}
            >
              <span className="social-icon">⌘</span>
              <div>
                <h3>GitHub</h3>
                <p>Explore my repositories</p>
              </div>
              <span className="social-arrow">↗</span>
            </motion.a>
          </div>

          {/* Download CV */}
          <div className="cv-container">
            <div>
              <p className="cv-label">MY RESUME</p>
              <h3>Interested in my background?</h3>
              <p>Take a look at my curriculum vitae.</p>
            </div>

            <motion.a
              href="https://drive.google.com/file/d/1NJ8w9Y4vuaN1yTSpkIp4I9dDc7-C__3A/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="cv-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My CV <span>↗</span>
            </motion.a>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <h3>ZACKY.</h3>

          <p>Designed & Built by Zacky Rio Orlando</p>

          <span>
            © {new Date().getFullYear()} Zacky Rio Orlando. All rights reserved.
          </span>
        </div>

        <a href="#home" className="back-to-top">
          Back to Top ↑
        </a>
      </footer>

      {/* IMAGE LIGHTBOX */}
      {previewImage && (
        <motion.div
          className="image-lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setPreviewImage(null)}
        >
          <button
            className="lightbox-close"
            onClick={() => setPreviewImage(null)}
            aria-label="Tutup gambar"
          >
            ✕
          </button>

          <motion.img
            src={previewImage}
            alt="Pratinjau gambar proyek"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}
    </>
  );
}

export default App;
