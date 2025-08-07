import React, { useState, useEffect, useRef } from "react";
import "../style/About.scss";

export default function About() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});
  const [activeTimeline, setActiveTimeline] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [typedText, setTypedText] = useState("");
  const sectionRef = useRef(null);

  // Typing animation
  const roles = [
    "Full-Stack Developer",
    "UI/UX Designer",
    "Problem Solver",
    "Creative Thinker",
  ];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    const typeText = () => {
      const currentText = roles[currentRole];
      let index = 0;
      setTypedText("");

      const timer = setInterval(() => {
        setTypedText(currentText.slice(0, index + 1));
        index++;

        if (index === currentText.length) {
          clearInterval(timer);
          setTimeout(() => {
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }, 2000);
        }
      }, 100);
    };

    typeText();
  }, [currentRole]);

  // Mouse tracking for parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener("mousemove", handleMouseMove);
      return () => section.removeEventListener("mousemove", handleMouseMove);
    }
  }, []);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll("[data-animate]");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const techStack = [
    { name: "React", level: 95, icon: "⚛️", color: "#61dafb" },
    { name: "TypeScript", level: 90, icon: "📘", color: "#3178c6" },
    { name: "Node.js", level: 88, icon: "🟢", color: "#68a063" },
    { name: "Python", level: 85, icon: "🐍", color: "#3776ab" },
    { name: "AWS", level: 82, icon: "☁️", color: "#ff9900" },
    { name: "Docker", level: 80, icon: "🐳", color: "#2496ed" },
  ];

  const timeline = [
    {
      year: "2024",
      title: "Senior Full-Stack Developer",
      company: "Tech Innovators Inc.",
      description:
        "Leading development of scalable web applications using modern technologies.",
      achievements: [
        "Led team of 5 developers",
        "Increased performance by 40%",
        "Launched 3 major products",
      ],
    },
    {
      year: "2022",
      title: "Full-Stack Developer",
      company: "Digital Solutions Ltd.",
      description:
        "Developed and maintained multiple client projects with focus on user experience.",
      achievements: [
        "Built 15+ web applications",
        "Improved code quality",
        "Mentored junior developers",
      ],
    },
    {
      year: "2020",
      title: "Frontend Developer",
      company: "StartUp Ventures",
      description:
        "Started my journey focusing on creating beautiful and functional user interfaces.",
      achievements: [
        "Mastered React ecosystem",
        "Designed responsive layouts",
        "Collaborated with UX team",
      ],
    },
  ];

  const certifications = [
    {
      name: "AWS Solutions Architect",
      issuer: "Amazon",
      year: "2024",
      verified: true,
    },
    {
      name: "React Developer Expert",
      issuer: "Meta",
      year: "2023",
      verified: true,
    },
    {
      name: "Google UX Design",
      issuer: "Google",
      year: "2023",
      verified: true,
    },
    {
      name: "Node.js Application Developer",
      issuer: "OpenJS",
      year: "2022",
      verified: true,
    },
  ];

  const projects = [
    {
      name: "E-Commerce Platform",
      tech: ["React", "Node.js", "MongoDB"],
      status: "Live",
      impact: "10k+ users",
    },
    {
      name: "AI Dashboard",
      tech: ["Next.js", "Python", "TensorFlow"],
      status: "Beta",
      impact: "500+ companies",
    },
    {
      name: "Mobile Banking App",
      tech: ["React Native", "GraphQL"],
      status: "Live",
      impact: "50k+ downloads",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`about-container ${darkMode ? "dark-theme" : ""}`}
      style={{
        "--mouse-x": `${mousePosition.x}%`,
        "--mouse-y": `${mousePosition.y}%`,
      }}
    >
      {/* Floating Background Elements */}
      <div className="bg-elements">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
      </div>

      {/* Theme Toggle */}
      <button
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle theme"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      <div className="container">
        {/* Hero Section */}
        <div
          className={`hero-section ${isVisible.hero ? "animate-in" : ""}`}
          id="hero"
          data-animate
        >
          <div className="hero-content">
            <div className="hero-badge">
              <span className="pulse-dot"></span>
              Available for new opportunities
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="gradient-text">Alex Johnson</span>
            </h1>

            <div className="typed-text">
              <span>I'm a </span>
              <span className="typing-animation">{typedText}</span>
              <span className="cursor">|</span>
            </div>

            <p className="hero-description">
              Crafting digital experiences that blend cutting-edge technology
              with intuitive design. I turn complex problems into elegant
              solutions that users love.
            </p>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">4+</div>
                <div className="stat-label">Years</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">98%</div>
                <div className="stat-label">Success Rate</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="profile-card">
              <div className="card-glow"></div>
              <img
                src="assets/img/my-profile-img.jpg"
                alt="Profile"
                className="profile-image"
              />
              <div className="tech-orbit">
                {techStack.slice(0, 4).map((tech, index) => (
                  <div
                    key={index}
                    className={`orbit-item orbit-${index + 1}`}
                    style={{ "--orbit-color": tech.color }}
                  >
                    {tech.icon}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack Section */}
        <div
          className={`tech-section ${isVisible.tech ? "animate-in" : ""}`}
          id="tech"
          data-animate
        >
          <h2 className="section-title">
            <span className="title-number">01</span>
            Tech Stack & Expertise
          </h2>

          <div className="tech-grid">
            {techStack.map((tech, index) => (
              <div
                key={index}
                className="tech-card"
                style={{ "--delay": `${index * 0.1}s` }}
              >
                <div className="tech-icon" style={{ color: tech.color }}>
                  {tech.icon}
                </div>
                <h3>{tech.name}</h3>
                <div className="skill-meter">
                  <div
                    className="skill-fill"
                    style={{
                      width: `${tech.level}%`,
                      backgroundColor: tech.color,
                    }}
                  ></div>
                </div>
                <span className="skill-percentage">{tech.level}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Timeline */}
        <div
          className={`timeline-section ${
            isVisible.timeline ? "animate-in" : ""
          }`}
          id="timeline"
          data-animate
        >
          <h2 className="section-title">
            <span className="title-number">02</span>
            Professional Journey
          </h2>

          <div className="timeline-container">
            <div className="timeline-line"></div>
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`timeline-item ${
                  activeTimeline === index ? "active" : ""
                }`}
                onClick={() => setActiveTimeline(index)}
              >
                <div className="timeline-marker">
                  <div className="marker-dot"></div>
                </div>
                <div className="timeline-content">
                  <div className="timeline-year">{item.year}</div>
                  <h3>{item.title}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.description}</p>
                  <div className="achievements">
                    {item.achievements.map((achievement, i) => (
                      <span key={i} className="achievement-tag">
                        ✓ {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects Showcase */}
        <div
          className={`projects-section ${
            isVisible.projects ? "animate-in" : ""
          }`}
          id="projects"
          data-animate
        >
          <h2 className="section-title">
            <span className="title-number">03</span>
            Featured Projects
          </h2>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-header">
                  <h3>{project.name}</h3>
                  <div
                    className={`status-badge ${project.status.toLowerCase()}`}
                  >
                    {project.status}
                  </div>
                </div>
                <div className="tech-tags">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-impact">
                  <span className="impact-icon">📈</span>
                  {project.impact}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div
          className={`certifications-section ${
            isVisible.certs ? "animate-in" : ""
          }`}
          id="certs"
          data-animate
        >
          <h2 className="section-title">
            <span className="title-number">04</span>
            Certifications & Learning
          </h2>

          <div className="certs-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="cert-card">
                <div className="cert-header">
                  <h3>{cert.name}</h3>
                  {cert.verified && (
                    <div className="verified-badge">✓ Verified</div>
                  )}
                </div>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-year">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div
          className={`contact-section ${isVisible.contact ? "animate-in" : ""}`}
          id="contact"
          data-animate
        >
          <div className="contact-content">
            <h2>Ready to collaborate?</h2>
            <p>
              Let's create something amazing together. I'm always excited about
              new challenges and innovative projects.
            </p>

            <div className="contact-actions">
              <button className="btn-primary">
                <span>Get In Touch</span>
                <span className="btn-arrow">→</span>
              </button>
              <button className="btn-secondary">
                <span>Download CV</span>
                <span className="btn-icon">📄</span>
              </button>
            </div>

            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>alex@example.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>San Francisco, CA</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">💼</span>
                <span>Available for freelance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
