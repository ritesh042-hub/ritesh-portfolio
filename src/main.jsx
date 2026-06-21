import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const profile = {
  name: "Ritesh Kumar",
  role: "CSE(IoT) Undergraduate | Full-Stack & IoT Developer",
  location: "Bengaluru, India",
  email: "ritesh.070kr@gmail.com",
  phone: "+91-7004964397",
  linkedin: "https://linkedin.com/in/riteshkmar",
  github: "https://github.com/ritesh042-hub",
  instagram: "https://www.instagram.com/riitesh._07",
  x: "https://x.com/Riteshkr_07",
  internship: "https://nobelnavigators.com/internship/",
  resume: "/Ritesh_Kumar_Resume.pdf",
  photo: "/ritesh-photo.png",
  internshipCertificate: "/internship-certificate.pdf",
  certificationsPdf: "/certifications.pdf",
};

const projects = [
  {
    title: "ResumeFit Radar",
    stack: "JavaScript, HTML, CSS, Vite",
    detail:
      "A free resume and job match analyzer with animated match score, keyword radar, found skills, missing keywords, ATS warnings, and personalized improvement suggestions.",
    code: "https://github.com/ritesh042-hub/resume-fit-radar",
    live: "https://resume-fit-radar.vercel.app/",
    status: "Completed",
  },
  {
    title: "SafeZone AI",
    stack: "React.js, Node.js, Firebase, AI Dashboard",
    detail:
      "Safety monitoring project focused on live alerts, real-time records, and emergency support workflow.",
    code: "https://github.com/ritesh042-hub/safezone_ai",
    live: "",
    status: "Completed",
  },
  {
    title: "CrashGuard IoT",
    stack: "IoT, Firebase, Node.js, React.js, Telegram API",
    detail:
      "Emergency response system with impact alerts, GPS location capture, hospital mapping, and real-time notifications.",
    code: "https://github.com/ritesh042-hub/crashguard_iot",
    live: "",
    status: "Completed",
  },
  {
    title: "Project Management System",
    stack: "React.js, Node.js, PostgreSQL, Prisma, Clerk",
    detail:
      "Collaborative workspace platform for project creation, task assignment, members, and invitations.",
    code: "https://github.com/ritesh042-hub/project-management",
    live: "",
    status: "Completed",
  },
  {
    title: "Outreach Automation Pipeline",
    stack: "Python, APIs, CSV, CLI",
    detail:
      "CLI automation pipeline for decision-maker search, duplicate removal, email preparation, and CSV export.",
    code: "https://github.com/ritesh042-hub/outreach-automation-pipeline",
    live: "",
    status: "Completed",
  },
  {
    title: "Smart Campus Management System",
    stack: "MongoDB, Express.js, React.js, Node.js",
    detail:
      "Campus portal planned with QR attendance, notices, announcements, results, and role-based access.",
    code: "",
    live: "",
    status: "Under Development",
  },
];

const skills = [
  "Java",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "REST APIs",
  "MongoDB",
  "PostgreSQL",
  "Prisma",
  "Clerk",
  "Firebase",
  "Arduino",
  "SQL",
  "Git",
  "GitHub",
  "Postman",
];

const targetRoles = [
  {
    title: "Software Engineer",
    fit:
      "Strong fit because I have built real software projects using Java, JavaScript, React, Node.js, databases, APIs, and GitHub-based development.",
    focus: "Problem solving, clean code, debugging, application logic",
  },
  {
    title: "Full-Stack Developer",
    fit:
      "Strong fit because I can work on both frontend and backend using React.js, Node.js, Express.js, MongoDB, PostgreSQL, Prisma, Clerk, and REST APIs.",
    focus: "Frontend UI, backend APIs, authentication, database workflows",
  },
  {
    title: "IoT Developer",
    fit:
      "Strong fit because my CSE(IoT) background and projects include sensors, Firebase, real-time monitoring, emergency alerts, and hardware-software integration.",
    focus: "IoT systems, Firebase, sensors, real-time data",
  },
  {
    title: "Java Developer",
    fit:
      "Strong fit because I have Java foundation knowledge, OOP, DSA, DBMS, algorithm design, and experience solving coding problems.",
    focus: "Java, OOP, DSA, backend logic, debugging",
  },
  {
    title: "Backend Developer",
    fit:
      "Strong fit because I have worked with server-side logic, Express.js, REST APIs, authentication flows, database schemas, and API integrations.",
    focus: "Node.js, Express.js, APIs, databases, authentication",
  },
  {
    title: "Embedded Systems Developer",
    fit:
      "Strong fit because I have IoT and embedded basics with Arduino, sensors, real-time systems, and hardware-software connection knowledge.",
    focus: "Arduino, sensors, embedded logic, monitoring systems",
  },
  {
    title: "API Integration Developer",
    fit:
      "Strong fit because I have built automation workflows using external APIs, CSV export, email pipeline logic, and safety confirmation modes.",
    focus: "REST APIs, automation, integrations, data flow",
  },
  {
    title: "Web Developer",
    fit:
      "Strong fit because I have created web interfaces, forms, dashboards, portfolio UI, frontend pages, and full-stack web applications.",
    focus: "HTML, CSS, React.js, responsive UI, dashboards",
  },
];

const certifications = [
  {
    title: "IBM SkillsBuild - Getting Started with Generative AI",
    provider: "IBM SkillsBuild",
  },
  {
    title: "Walmart Global Tech Advanced Software Engineering",
    provider: "Forage",
  },
  {
    title: "JP Morgan Chase & Co. Software Engineering",
    provider: "Forage",
  },
  {
    title: "Goldman Sachs Controllers Job Simulation",
    provider: "Forage",
  },
  {
    title: "Infosys Digital Electronics",
    provider: "Infosys Springboard",
  },
  {
    title: "Infosys Machine Learning Foundation",
    provider: "Infosys Springboard",
  },
  {
    title: "Infosys Front End Web Developer",
    provider: "Infosys Springboard",
  },
  {
    title: "Infosys Java Foundation",
    provider: "Infosys Springboard",
  },
];

const contactLinks = [
  {
    name: "X",
    label: "𝕏",
    href: profile.x,
  },
  {
    name: "LinkedIn",
    label: "in",
    href: profile.linkedin,
  },
  {
    name: "GitHub",
    label: "GH",
    href: profile.github,
  },
  {
    name: "Gmail",
    label: "✉",
    href: `mailto:${profile.email}`,
  },
  {
    name: "Phone",
    label: "☎",
    href: "tel:+917004964397",
  },
  {
    name: "Instagram",
    label: "IG",
    href: profile.instagram,
  },
];

function App() {
  const [photoZoomed, setPhotoZoomed] = useState(false);
  const [activeCard, setActiveCard] = useState(null);

  const handlePhotoClick = () => {
    setPhotoZoomed((prev) => !prev);
  };

  const handleCardClick = (cardId) => {
    setActiveCard((prev) => (prev === cardId ? null : cardId));
  };

  useEffect(() => {
    const revealItems = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => {
      revealItems.forEach((item) => observer.unobserve(item));
    };
  }, []);

  const animateRedirect = (event) => {
    event.stopPropagation();
    event.currentTarget.classList.add("redirecting");

    setTimeout(() => {
      event.currentTarget.classList.remove("redirecting");
    }, 650);
  };

  return (
    <div className="app">
      <div className="page-glow"></div>

      <header className="topbar">
        <a href="#home" className="logo">
          RK<span>.</span>
        </a>

        <nav className="nav">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#roles">Roles</a>
          <a href="#internship">Internship</a>
          <a href="#certifications">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero section" data-reveal>
          <div className="photo-wrap">
            <button
              className={`profile-photo ${photoZoomed ? "photo-zoomed" : ""}`}
              onClick={handlePhotoClick}
              type="button"
              aria-label="Profile photo"
            >
              <span className="ring ring-one"></span>
              <span className="ring ring-two"></span>
              <img src={profile.photo} alt="Ritesh Kumar" />
            </button>
          </div>

          <div className="hero-content">
            <p className="tag">Portfolio</p>
            <h1>{profile.name}</h1>
            <h2>{profile.role}</h2>

            <p className="summary">
              I build full-stack, IoT, and automation projects using clean UI,
              backend APIs, databases, Firebase, real-time systems, and API
              integrations.
            </p>

            <div className="hero-buttons">
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                onClick={animateRedirect}
              >
                View Resume
              </a>

              <a href="#projects">View Projects</a>
            </div>
          </div>
        </section>

        <section id="projects" className="section" data-reveal>
          <div className="section-title">
            <p className="tag">Selected Work</p>
            <h2>Projects</h2>
            <p className="section-desc">
              These projects show my practical experience in full-stack
              development, IoT systems, automation, Firebase, APIs, databases,
              and real-time application workflows.
            </p>
          </div>

          <div className="cards">
            {projects.map((project) => (
              <article
                className={`card project-card clickable-card ${
                  activeCard === `project-${project.title}` ? "card-active" : ""
                }`}
                key={project.title}
                onClick={() => handleCardClick(`project-${project.title}`)}
              >
                <div className="project-head">
                  <h3>{project.title}</h3>

                  <span
                    className={
                      project.status === "Under Development"
                        ? "status dev"
                        : "status"
                    }
                  >
                    {project.status}
                  </span>
                </div>

                <p className="stack">{project.stack}</p>
                <p>{project.detail}</p>

                <div className="project-actions">
                  {project.live && (
                    <a
                      className="code-btn live-btn"
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      onClick={animateRedirect}
                    >
                      View Project
                    </a>
                  )}

                  {project.code ? (
                    <a
                      className="code-btn"
                      href={project.code}
                      target="_blank"
                      rel="noreferrer"
                      onClick={animateRedirect}
                    >
                      View Code
                    </a>
                  ) : (
                    <span className="code-btn disabled">Code Coming Soon</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="section" data-reveal>
          <div className="section-title">
            <p className="tag">Toolkit</p>
            <h2>Skills</h2>
            <p className="section-desc">
              My technical skills cover programming, frontend development,
              backend development, databases, IoT basics, API testing,
              debugging, and project building tools.
            </p>
          </div>

          <div className="skills">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section id="roles" className="section" data-reveal>
          <div className="section-title">
            <p className="tag">Career Target</p>
            <h2>Looking For Roles</h2>
            <p className="section-desc">
              I am open to internships, entry-level opportunities, and full-time
              roles where I can contribute to software development, IoT
              solutions, backend systems, APIs, and full-stack products.
            </p>
          </div>

          <div className="role-grid">
            {targetRoles.map((role, index) => (
              <article
                className={`role-card clickable-card ${
                  activeCard === `role-${index}` ? "card-active" : ""
                }`}
                key={role.title}
                onClick={() => handleCardClick(`role-${index}`)}
              >
                <span>Open to</span>
                <h3>{role.title}</h3>
                <p>{role.fit}</p>
                <small>{role.focus}</small>
              </article>
            ))}
          </div>
        </section>

        <section id="internship" className="section" data-reveal>
          <div className="section-title">
            <p className="tag">Experience</p>
            <h2>Internship</h2>
            <p className="section-desc">
              This internship helped me improve my communication, leadership,
              presentation, web design, troubleshooting, and peer-learning
              skills through a structured learner-to-leader program.
            </p>
          </div>

          <article
            className={`internship-card clickable-card ${
              activeCard === "internship" ? "card-active" : ""
            }`}
            onClick={() => handleCardClick("internship")}
          >
            <h3>Nobel Fundamentals Program</h3>
            <p className="stack">Internship • Mar 2025 – Jul 2025</p>

            <p>
              Completed a 90-hour learner-to-leader internship covering web
              design, pitch presentation, communication, leadership, and
              troubleshooting.
            </p>

            <div className="action-row">
              <a
                className="internship-link"
                href={profile.internship}
                target="_blank"
                rel="noreferrer"
                onClick={animateRedirect}
              >
                Visit Internship Page
              </a>

              <a
                className="certificate-btn"
                href={profile.internshipCertificate}
                target="_blank"
                rel="noreferrer"
                onClick={animateRedirect}
              >
                View Internship Certificate
              </a>
            </div>
          </article>
        </section>

        <section id="certifications" className="section" data-reveal>
          <div className="section-title">
            <p className="tag">Achievements</p>
            <h2>Certifications</h2>
            <p className="section-desc">
              These certifications helped me build industry-relevant skills in
              Java, frontend development, digital electronics, machine learning,
              software engineering, data structures, database design, and
              generative AI.
            </p>
          </div>

          <div className="cert-grid">
            {certifications.map((certificate, index) => (
              <article
                className={`cert-card clickable-card ${
                  activeCard === `cert-${index}` ? "card-active" : ""
                }`}
                key={certificate.title}
                onClick={() => handleCardClick(`cert-${index}`)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{certificate.title}</h3>
                <p>{certificate.provider}</p>
              </article>
            ))}
          </div>

          <a
            className="certificate-btn"
            href={profile.certificationsPdf}
            target="_blank"
            rel="noreferrer"
            onClick={animateRedirect}
          >
            View All Certifications
          </a>
        </section>

        <section id="contact" className="contact-section" data-reveal>
          <div className="contact-card">
            <p className="tag">Contact</p>

            <h2>
              Have an opportunity?
              <br />
              Let&apos;s connect.
            </h2>

            <p className="contact-text">
              I&apos;m open to internships, entry-level jobs, full-time
              developer roles, IoT projects, and full-stack opportunities.
              Reach out if you are building something exciting.
            </p>

            <a
              className="email-pill"
              href={`mailto:${profile.email}`}
              onClick={animateRedirect}
            >
              <span>✉</span>
              {profile.email}
            </a>

            <div className="contact-icons">
              {contactLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={link.name}
                  onClick={animateRedirect}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <p className="location">{profile.location}</p>

            <p className="footer-note">
              © {new Date().getFullYear()} {profile.name}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);