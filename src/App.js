import React, { useState, useEffect } from "react";
import logoAtl from "./LOGO-ATL.png";
import logi from "./camionatl.png";
import logi2 from "./equipeatl.png";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const images = [logi, logi2];
  const [currentImage, setCurrentImage] = useState(0);

  // Remplace ton useEffect du slider par celui-ci :
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // ✅ STATES FORMULAIRE (manquaient)
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // ✅ SUBMIT WEB3FORMS CORRIGÉ
  const onSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setResult("Envoi en cours...");

    const formData = new FormData(event.target);

    formData.append("access_key", "2f85da00-9bca-4353-a3f6-fc932c8e5a2d");
    formData.append("subject", "🚀 Nouvelle demande client - ATL Logistique");
    formData.append("from_name", "ATL Logistique Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("✅ Message envoyé avec succès !");
        event.target.reset();
      } else {
        setResult("❌ Erreur lors de l'envoi.");
      }
    } catch (error) {
      setResult("❌ Une erreur est survenue.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? "scrolled" : ""}`} id="navbar">
        <div className="nav-inner">
          <a href="#" className="logo">
            <img src={logoAtl} alt="Logo ATL" className="logo-img" />
          </a>
          <ul className="nav-links">
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#about">À Propos</a>
            </li>
            <li>
              <a href="#process">Processus</a>
            </li>
            <li>
              <a href="#contact" className="nav-cta">
                Contactez-nous
              </a>
            </li>
          </ul>
          <button
            className="burger"
            id="burger"
            aria-label="Menu"
            onClick={toggleMenu}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
        <div
          className={`mobile-menu ${isMenuOpen ? "open" : ""}`}
          id="mobileMenu"
        >
          <a href="#services" onClick={toggleMenu}>
            Services
          </a>
          <a href="#about" onClick={toggleMenu}>
            À Propos
          </a>
          <a href="#process" onClick={toggleMenu}>
            Processus
          </a>
          <a href="#contact" onClick={toggleMenu}>
            Contactez-nous
          </a>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <div className="grid-overlay"></div>
        </div>
        <div className="hero-content">
          <div className="hero-tag">Logistique & Transport</div>
          <h1 className="hero-title">
            <span className="line">VOS SOLUTIONS</span>
            <span className="line accent">LOGISTIQUES</span>
            <span className="line">PERFORMANTES</span>
          </h1>
          <p className="hero-desc">
            Solutions de transport, gestion de chaîne d'approvisionnement et
            optimisation logistique pour entreprises ambitieuses.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn-primary">
              Demander un devis
            </a>
            <a href="#services" class="btn-outline">
              Nos services
            </a>
          </div>
          <div className="hero-metrics">
            <div className="metric">
              <span className="metric-num">+500</span>
              <span className="metric-label">Clients</span>
            </div>
            <div className="metric-sep"></div>
            <div className="metric">
              <span className="metric-num">98%</span>
              <span className="metric-label">Livraisons à temps</span>
            </div>
            <div className="metric-sep"></div>
            <div className="metric">
              <span className="metric-num">100%</span>
              <span className="metric-label">Clients satisfaits</span>
            </div>
            <div className="metric-sep"></div>
            <div className="metric">
              <span className="metric-num">24/7</span>
              <span className="metric-label">Support actif</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="float-card card-1">
            📦 <strong>Stock</strong> sécurisé
          </div>
          <div className="float-card card-2">
            🌍 <strong>International</strong> performant
          </div>
          <div className="float-card card-3">
            ✈️ <strong>AOG</strong> disponible 24/7
          </div>
          <div className="float-card card-4">
            ⚡ <strong>Express</strong> rapide
          </div>
          <div className="float-card card-5">
            🚚 <strong>Navette</strong> régulière & planifiée
          </div>
        </div>
      </section>
      {/* Services Section */}
      <section className="services" id="services">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Ce que nous faisons</span>
            <h2 className="section-title">
              NOS SERVICES
              <br />
              <span className="accent">LOGISTIQUES</span>
            </h2>
          </div>
          <div className="services-grid">
            {/* Navette */}
            <div className="service-card" data-delay="0">
              <div className="service-icon-wrap navette">
                {/* Nouvelle Icône : Véhicule de transport express / Navette logistique épurée */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M14 18H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h8M14 6h4l3 4v6a2 2 0 0 1-2 2h-1"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M14 6v12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="7.5"
                    cy="18.5"
                    r="2.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="17.5"
                    cy="18.5"
                    r="2.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
              <h3>Navette</h3>
              <p>
                Service de navette régulier entre vos sites et entrepôts.
                Rotations planifiées, fiables et ponctuelles pour fluidifier vos
                opérations quotidiennes.
              </p>
              <ul>
                <li>Rotations programmées</li>
                <li>Suivi GPS en temps réel</li>
                <li>Véhicules dédiés</li>
              </ul>
              <a href="#contact" className="service-link">
                En savoir plus
              </a>
            </div>

            {/* Cours Express */}
            <div className="service-card" data-delay="100">
              <div className="service-badge">Rapide</div>
              <div className="service-icon-wrap express">
                {/* Icône : Chronomètre de précision combiné à un vecteur de vitesse */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="12"
                    cy="13"
                    r="8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M12 9v4l2.5 2.5M10 2h4M12 2v3"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M19 7l1.5-1.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>Cours Express</h3>
              <p>
                Livraison urgente en circuit court. Délais garantis pour vos
                colis et documents prioritaires, avec prise en charge immédiate
                à la commande.
              </p>
              <ul>
                <li>Enlèvement en 1h</li>
                <li>Livraison même jour</li>
                <li>Confirmation instantanée</li>
              </ul>
              <a href="#contact" className="service-link">
                En savoir plus
              </a>
            </div>

            {/* Stockage */}
            <div className="service-card" data-delay="200">
              <div className="service-icon-wrap stockage">
                {/* Icône : Structure d'entrepôt modulaire tridimensionnelle épurée */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21 8v8a2 2 0 01-1 1.73l-7 4a2 2 0 01-2 0l-7-4A2 2 0 013 16V8a2 2 0 011-1.73l7-4a2 2 0 012 0l7 4A2 2 0 0121 8z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>Stockage</h3>
              <p>
                Entrepôts sécurisés et gérés avec des systèmes WMS modernes.
                Stockage flexible à court ou long terme, adapté à tous types de
                marchandises.
              </p>
              <ul>
                <li>Stockage sécurisé 24h/7j</li>
                <li>Gestion FIFO / LIFO</li>
                <li>Inventaire en ligne</li>
              </ul>
              <a href="#contact" className="service-link">
                En savoir plus
              </a>
            </div>

            {/* AOG */}
            <div className="service-card" data-delay="300">
              <div className="service-badge aog-badge">Prioritaire</div>
              <div className="service-icon-wrap aog">
                {/* Icône : Avion de ligne au tracé technique et précis */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21 16V14.5L13.5 10V3.5C13.5 2.67 12.83 2 12 2s-1.5 .67-1.5 1.5V10L3 14.5V16l7.5-2.5V19L8.5 20.5V22l3.5-1 3.5 1v-1.5L13.5 19v-5.5L21 16z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3>AOG</h3>
              <p>
                Aircraft On Ground — Service d'urgence pour la livraison de
                pièces aéronautiques critiques. Disponible 24h/24, 7j/7, avec
                prise en charge express sous toutes conditions.
              </p>
              <ul>
                <li>Disponibilité 24h/24 – 7j/7</li>
                <li>Livraison prioritaire internationale</li>
              </ul>
              <a href="#contact" className="service-link">
                Contacter l'équipe AOG
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section className="about" id="about">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="about-img-box">
              <div className="slider-wrapper">
                {images.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`ATL Logistique ${index + 1}`}
                    className={`slider-img ${index === currentImage ? "active" : ""}`}
                  />
                ))}
                <div className="slider-dots">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      className={`dot ${index === currentImage ? "active" : ""}`}
                      onClick={() => setCurrentImage(index)}
                      aria-label={`Image ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="about-content">
            <span className="section-tag">Qui sommes-nous</span>

            <h2 className="section-title">
              EXPERT EN
              <br />
              <span className="accent">TRANSPORT & LOGISTIQUE</span>
            </h2>

            <p className="about-text">
              ATL Logistique est une entreprise spécialisée dans le transport,
              la logistique et la gestion des flux de marchandises. Grâce à
              notre expertise et à notre engagement envers la qualité de
              service, nous accompagnons les professionnels dans l'optimisation
              de leurs opérations logistiques en France et à l'international.
            </p>

            <p className="about-text">
              Basés à Roissy-en-France, au cœur d'un pôle stratégique du
              transport européen, nous proposons des solutions fiables, rapides
              et adaptées aux besoins de chaque client. Notre objectif est de
              garantir une chaîne logistique performante et sécurisée.
            </p>

            <div className="about-features">
              <div className="feature-item">
                <span className="fi-icon">🚚</span> Service de Navette
              </div>

              <div className="feature-item">
                <span className="fi-icon">📦</span> Solutions de Stockage
              </div>

              <div className="feature-item">
                <span className="fi-icon">⚡</span> Course Express
              </div>

              <div className="feature-item">
                <span className="fi-icon">✈️</span> Service AOG
              </div>
            </div>

            <a href="#contact" className="service-link">
              Travailler avec nous
            </a>
          </div>
        </div>
      </section>
      {/* Process Section */}
      <section className="process" id="process">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Comment ça marche</span>
            <h2 className="section-title">
              NOTRE <span className="accent">PROCESSUS</span>
            </h2>
          </div>
          <div className="process-steps">
            <div className="step">
              <div className="step-num">01</div>
              <div className="step-content">
                <h4>Analyse des besoins</h4>
                <p>
                  Nous étudions votre activité et vos flux logistiques pour
                  proposer la meilleure solution.
                </p>
              </div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-num">02</div>
              <div className="step-content">
                <h4>Proposition sur-mesure</h4>
                <p>
                  Devis détaillé et plan opérationnel personnalisé à votre
                  secteur d'activité.
                </p>
              </div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-num">03</div>
              <div className="step-content">
                <h4>Mise en œuvre</h4>
                <p>
                  Déploiement rapide avec suivi dédié et intégration dans vos
                  systèmes existants.
                </p>
              </div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-num">04</div>
              <div className="step-content">
                <h4>Suivi & Optimisation</h4>
                <p>
                  Reporting régulier et amélioration continue pour maximiser vos
                  performances.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="section-tag">Nous contacter</span>

            <h2 className="section-title">
              PARLONS DE
              <br />
              <span className="accent">VOS PROJETS</span>
            </h2>

            <p>
              Obtenez un devis gratuit sous 24h. Notre équipe est disponible
              pour analyser vos besoins et vous proposer la meilleure solution
              logistique.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <span className="ci-icon">📍</span>
                <div>
                  <strong>Adresse</strong>
                  <span>
                    277 Rue de la Belle Étoile, 95700 Roissy-en-France, France
                  </span>
                </div>
              </div>

              <div className="contact-item">
                <span className="ci-icon">📞</span>
                <div>
                  <strong>Téléphone</strong>
                  <span>+33 7 63 14 48 20</span>
                </div>
              </div>

              <div className="contact-item">
                <span className="ci-icon">📧</span>
                <div>
                  <strong>Email</strong>
                  <span>sasatllogistique@gmail.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-box">
            <form className="contact-form" id="contactForm" onSubmit={onSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Nom complet *</label>
                  <input
                    type="text"
                    name="Nom complet :"
                    placeholder="Votre nom"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Entreprise</label>
                  <input
                    type="text"
                    name="Entreprise :"
                    placeholder="Nom de l'entreprise"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    name="Email :"
                    placeholder="votre@email.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Téléphone</label>
                  <input
                    type="tel"
                    name="Telephone :"
                    placeholder="+212 6XX-XXXXXX"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Service souhaité</label>
                <select name="Service :" defaultValue="">
                  <option value="" disabled hidden>
                    -- Choisir un service --
                  </option>
                  <option value="Navette">Navette</option>
                  <option value="Cours Express">Cours Express</option>
                  <option value="Stockage">Stockage</option>
                  <option value="AOG">AOG</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message *</label>
                <textarea
                  name="Message :"
                  rows="4"
                  placeholder="Décrivez votre besoin logistique..."
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-primary full-width"
                disabled={isSubmitting}
                style={{
                  background: result.includes("✅") ? "#16a34a" : "",
                  transition: "all 0.3s ease",
                }}
              >
                {isSubmitting ? "Envoi..." : result || "Envoyer ma demande →"}
              </button>
              <p className="form-note">Réponse garantie sous 24h ouvrables</p>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo">
              <img src={logoAtl} alt="Logo ATL" className="logo-img" />
            </a>

            <p>
              ATL Logistique est votre partenaire de confiance pour le
              transport, la logistique et les solutions express en France et à
              l'international. Nous mettons notre expertise au service de vos
              besoins logistiques.
            </p>

            <div className="social-links">
              <a
                href="https://www.facebook.com/profile.php?id=61590792232619"
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://www.instagram.com/atl.express?igsh=bTVhYjJzNWFzaWpt"
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li>
                <a href="#services">Navette</a>
              </li>
              <li>
                <a href="#services">Course Express</a>
              </li>
              <li>
                <a href="#services">Stockage</a>
              </li>
              <li>
                <a href="#services">AOG</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Entreprise</h4>
            <ul>
              <li>
                <a href="#about">À propos</a>
              </li>
              <li>
                <a href="#services">Nos services</a>
              </li>
              <li>
                <a href="#process">processus</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li>277 Rue de la Belle Étoile, 95700 Roissy-en-France</li>
              <li>
                <a href="tel:+33763144820">+33 7 63 14 48 20</a>
              </li>
              <li>
                <a href="mailto:sasatllogistique@gmail.com">
                  sasatllogistique@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ATL Logistique. Tous droits réservés.</p>

          <div className="footer-links">
            <a href="#">Mentions légales</a>
            <a href="#">Politique de confidentialité</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
