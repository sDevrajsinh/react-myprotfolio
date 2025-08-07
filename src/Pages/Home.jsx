import React, { useEffect, useRef, useState } from "react";
import Typed from "typed.js";
import hero from "../img/hero-bg.jpg";
import "../style/Home.scss";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef(null);
  const typedRef = useRef(null);

  // Typing animation with enhanced options
  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        "Full Stack Developer 🚀",
        "MERN Stack Expert 💻",
        "React.js Specialist ⚛️",
        "Node.js Engineer 🟢",
        "JavaScript Ninja 🥷",
        "API Architect 🏗️",
        "Database Designer 🗄️",
        "Cloud Developer ☁️",
        "UI/UX Enthusiast 🎨",
        "Problem Solver 🧩",
      ],
      typeSpeed: 80,
      backSpeed: 40,
      backDelay: 2000,
      startDelay: 1000,
      loop: true,
      showCursor: true,
      cursorChar: "|",
      fadeOut: true,
      fadeOutClass: "typed-fade-out",
      fadeOutDelay: 500,
    });

    return () => typed.destroy();
  }, []);

  // Visibility animation trigger
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={heroRef} id="hero" className="hero-section">
      {/* Background Image */}
      <div className="hero-background">
        <img src={hero} alt="Background" className="hero-bg" />
        <div className="hero-overlay"></div>
      </div>

      {/* Main Content */}
      <div className="container hero-content">
        <div className="hero-grid">
          <div className={`hero-main ${isVisible ? "animate-in" : ""}`}>
            <div className="hero-badge">
              <span className="badge-icon">✨</span>
              <span>Welcome to my digital world</span>
            </div>

            <h1 className="hero-title">
              <span className="greeting">Hi, I'm</span>
              <span className="name">Devrajsinh Solanki</span>
              <span className="title-decoration"></span>
            </h1>

            <div className="hero-subtitle">
              <span className="intro-text">I'm a passionate </span>
              <span ref={typedRef} className="typed-text"></span>
            </div>

            <p className="hero-description">
              Crafting digital experiences with modern technologies and creative
              solutions. I transform ideas into reality through clean code and
              innovative design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
