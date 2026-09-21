import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  Check,
  ChevronDown,
  Code2,
  Database,
  ExternalLink,
  Github,
  GitFork,
  Menu,
  Phone,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import resumePdf from "@/docs/suman-bisunkhe-resume.pdf";
import profilePhoto from "@/docs/profile.jpg";

const ContactGitIcon = () => (
  <svg
    viewBox="0 0 16 16"
    width={21}
    height={21}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);
const ContactLinkedInIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width={21}
    height={21}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const ContactTelegramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width={21}
    height={21}
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

const sectionTitles: Record<string, string> = {
  top: "Home · Suman Bisunkhe",
  work: "Work · Suman Bisunkhe",
  about: "About · Suman Bisunkhe",
  skills: "Skills · Suman Bisunkhe",
  experience: "Experience · Suman Bisunkhe",
  contact: "Contact · Suman Bisunkhe",
};

const projects = [
  {
    number: "01",
    title: "AI-Powered Photo Distribution System",
    type: "Backend",
    category: "AI / Computer Vision / Automation",
    description:
      "An AI-powered photo distribution platform that uses face recognition to automatically match event photographs with registered users and deliver matched photos through Telegram.",
    stack: [
      "Python",
      "FastAPI",
      "face_recognition",
      "MongoDB Atlas",
      "Cloudinary",
      "Telegram Bot API",
    ],
    signal: "FACE MATCHING / AUTOMATION",
    github: "https://github.com/sumanbisunkhe/pds-backend",
    architecture: [
      "FTP / Watchdog",
      "Face encoding",
      "Cloudinary",
      "Telegram delivery",
    ],
    highlights: [
      "128D face encoding and recognition",
      "FTP and local file monitoring",
      "Automatic matching and Telegram notifications",
    ],
  },
  {
    number: "02",
    title: "MessageIn",
    type: "Full Stack",
    category: "Real-Time Communication / Full Stack",
    description:
      "A real-time messaging platform for secure one-to-one and group communication with rich media sharing, search, presence, and encrypted private messaging.",
    stack: [
      "Next.js",
      "React",
      "Java 17",
      "Spring Boot",
      "WebSocket",
      "PostgreSQL",
    ],
    signal: "REAL-TIME / MEDIA / SECURITY",
    github: "https://github.com/sumanbisunkhe/boli",
    architecture: [
      "Next.js client",
      "WebSocket / STOMP",
      "Spring Security",
      "PostgreSQL",
    ],
    highlights: [
      "One-to-one and group messaging",
      "Media sharing and presence",
      "JWT, OAuth2, and role-based access",
    ],
  },
  {
    number: "03",
    title: "E-Commerce Backend System",
    type: "Backend",
    category: "Backend / E-Commerce",
    description:
      "A scalable e-commerce platform backend providing secure authentication, product management, orders, payments, inventory, analytics, and recommendations.",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JPA",
      "PostgreSQL",
      "Cloudinary",
    ],
    signal: "PRODUCTS / ORDERS / PAYMENTS",
    github: "https://github.com/sumanbisunkhe/ecommerce-system-backend",
    architecture: [
      "REST controllers",
      "Service layer",
      "JPA / Hibernate",
      "Security",
    ],
    highlights: [
      "Admin, merchant, and customer roles",
      "Orders, payments, and inventory",
      "Analytics and product recommendations",
    ],
  },
  {
    number: "04",
    title: "Inventory Control System",
    type: "Backend",
    category: "Business Automation / Inventory",
    description:
      "An inventory management system that automates product tracking, supplier management, low-stock alerts, CSV operations, and supplier order workflows.",
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "JPA"],
    signal: "STOCK / SUPPLIERS / ALERTS",
    github: "https://github.com/sumanbisunkhe/inventory-control-system",
    architecture: [
      "Owner workflows",
      "Stock monitoring",
      "Email alerts",
      "Supplier orders",
    ],
    highlights: [
      "Bulk CSV import and export",
      "Continuous low-stock detection",
      "Supplier routing and replenishment",
    ],
  },
  {
    number: "05",
    title: "URL Shortener",
    type: "Full Stack",
    category: "Security / Web Application",
    description:
      "A secure URL shortening service with authentication, custom aliases, expiration controls, analytics, user management, and role-based access.",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "MySQL",
      "Thymeleaf",
    ],
    signal: "SHORT LINKS / ANALYTICS",
    github: "https://github.com/sumanbisunkhe/url-shortner-thymeleaf",
    architecture: [
      "Web application",
      "JWT security",
      "URL lifecycle",
      "Analytics",
    ],
    highlights: [
      "Custom aliases and expiration",
      "Usage analytics and pagination",
      "Secure sessions and CSRF protection",
    ],
  },
  {
    number: "06",
    title: "Aesthetic Portfolio",
    type: "Frontend",
    category: "Frontend / CMS / Interactive UI",
    description:
      "A modern portfolio and blogging platform with dynamic content, authentication, social interactions, search, filtering, and motion-driven UI.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Contentful",
      "Firebase",
    ],
    signal: "CONTENT / SOCIAL / MOTION",
    github: "https://github.com/sumanbisunkhe/aesthetic-portfolio",
    architecture: ["React UI", "Contentful", "Firebase Auth", "Firestore"],
    highlights: [
      "Dynamic blog posts and rich text",
      "Likes, bookmarks, comments, and views",
      "Search, filtering, and motion-driven UI",
    ],
  },
  {
    number: "07",
    title: "BlogEcho",
    type: "Backend",
    category: "REST API / Backend",
    description:
      "A secure RESTful blogging platform for managing users, blogs, and comments with JWT authentication, validation, and OpenAPI documentation.",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JPA",
      "PostgreSQL",
      "Swagger",
    ],
    signal: "BLOGS / USERS / OPENAPI",
    github: "https://github.com/sumanbisunkhe/BlogEcho",
    architecture: ["Blog APIs", "User APIs", "Comment APIs", "OpenAPI 3"],
    highlights: [
      "Blog CRUD and comment management",
      "OTP generation and verification",
      "JWT authorization and Swagger documentation",
    ],
  },
  {
    number: "08",
    title: "Expense Tracker",
    type: "Backend",
    category: "Backend / Personal Finance",
    description:
      "A Spring Boot backend application for secure user and expense management with authentication, role-based access control, and PostgreSQL persistence.",
    stack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JPA",
      "PostgreSQL",
      "Maven",
    ],
    signal: "EXPENSES / ROLES / API",
    github: "https://github.com/sumanbisunkhe/Expense-Tracker",
    architecture: ["REST API", "User management", "Expense CRUD", "PostgreSQL"],
    highlights: [
      "User registration and authentication",
      "Admin and User roles",
      "Secure expense CRUD endpoints",
    ],
  },
];
const skills = [
  { label: "Languages", icon: Braces, values: ["Java", "SQL", "JavaScript"] },
  {
    label: "Frameworks",
    icon: Code2,
    values: ["Spring Boot", "Spring MVC", "Hibernate"],
  },
  { label: "Data", icon: Database, values: ["MySQL", "PostgreSQL"] },
  { label: "Security", icon: ShieldCheck, values: ["JWT", "RBAC"] },
  {
    label: "Tools",
    icon: Check,
    values: [
      "Git",
      "Postman",
      "IntelliJ",
      "Maven",
      "Docker (basic)",
      "ModelMapper",
      "Lombok",
    ],
  },
];
const floatingSkills = [
  ["Java", "devicon-java-plain colored"],
  ["Spring Boot", "devicon-spring-original colored"],
  ["Python", "devicon-python-plain colored"],
  ["FastAPI", "devicon-fastapi-plain"],
  ["JavaScript", "devicon-javascript-plain colored"],
  ["React", "devicon-react-original colored"],
  ["Next.js", "devicon-nextjs-plain"],
  ["TypeScript", "devicon-typescript-plain colored"],
  ["PostgreSQL", "devicon-postgresql-plain colored"],
  ["MySQL", "devicon-mysql-plain colored"],
  ["MongoDB", "devicon-mongodb-plain colored"],
  ["Docker", "devicon-docker-plain colored"],
  ["Git", "devicon-git-plain colored"],
  ["Tailwind CSS", "devicon-tailwindcss-plain colored"],
  ["Firebase", "devicon-firebase-plain colored"],
  ["Maven", "devicon-maven-plain colored"],
  ["IntelliJ IDEA", "devicon-intellij-plain"],
];
const experiences = [
  {
    period: "JUL 2025 — PRESENT",
    company: "Qpixel",
    role: "Java Developer",
    focus:
      "Building production-ready backend services, APIs, and scalable Java applications.",
  },
  {
    period: "APR 2025 — JUN 2025",
    company: "Qpixel",
    role: "Internship",
    focus:
      "Built Spring Boot applications while contributing to backend services and API development in a production environment.",
  },
];

type Project = (typeof projects)[number];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [expandedProject, setExpandedProject] = useState<Project | null>(null);
  const [active, setActive] = useState("top");
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    document.title = sectionTitles[active] ?? sectionTitles.top;
  }, [active]);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setProgress(max ? (scrollY / max) * 100 : 0);
      const ids = ["top", "work", "about", "skills", "experience", "contact"];
      const current = ids.find(id => {
        const el = document.getElementById(id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top < innerHeight * 0.38 && r.bottom > innerHeight * 0.38;
      });
      if (current) setActive(current);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => removeEventListener("scroll", onScroll);
  }, []);
  const scrollTo = (id: string) => {
    setActive(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  return (
    <main className="premium-site">
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      <header className="premium-nav">
        <button className="brand-lockup" onClick={() => scrollTo("top")}>
          <span>SB</span>
          <b>Suman Bisunkhe</b>
        </button>
        <nav className={menuOpen ? "premium-links open" : "premium-links"}>
          <div className="nav-section-links">
            {[
              ["top", "Home"],
              ["work", "Work"],
              ["about", "About"],
              ["skills", "Skills"],
              ["experience", "Experience"],
            ].map(([id, label]) => (
              <button
                key={id}
                className={active === id ? "active" : ""}
                onClick={() => scrollTo(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="nav-action-links">
            <a
              className="nav-resume"
              href={resumePdf}
              target="_blank"
              rel="noreferrer"
            >
              Resume <ExternalLink size={13} />
            </a>
            <button
              className="nav-contact"
              onClick={() => scrollTo("contact")}
              aria-label="Contact"
            >
              <Phone size={20} />
              <span>Contact</span>
              <ArrowUpRight
                className="nav-contact-arrow"
                size={14}
                aria-hidden="true"
              />
            </button>
          </div>
        </nav>
        <button
          className="mobile-menu"
          onClick={() => {
            setMenuOpen(!menuOpen);
            window.dispatchEvent(new Event("aichat:close"));
          }}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      <section id="top" className="premium-hero">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />
        <div className="hero-grid" />
        <div className="hero-inner">
          <h1>
            Backend systems,
            <br />
            <em>made dependable.</em>
          </h1>
          <div className="hero-lower">
            <p>
              I build secure, scalable RESTful APIs with Java and Spring Boot —
              with a focus on clean code, real-time systems, and
              production-ready backends.
            </p>
            <div className="hero-cta">
              <Button onClick={() => scrollTo("work")}>
                Selected works <ArrowDownRight size={16} />
              </Button>
              <a
                href={resumePdf}
                target="_blank"
                rel="noreferrer"
                className="quiet-link"
              >
                View resume <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="work" className="premium-section work-section">
        <div className="section-lead">
          <div>
            <p className="micro-label">Things I built</p>
            <h2>
              Systems with a<br />
              <em>reason to exist.</em>
            </h2>
          </div>
          <p>
            Eight projects spanning backend systems, AI automation, real-time
            communication, e-commerce, and interactive frontend work.
          </p>
        </div>
        <div className="project-accordion">
          {projects.map(project => {
            const expanded = expandedProject?.title === project.title;
            return (
              <article
                className={`project-accordion-item ${expanded ? "is-expanded" : ""}`}
                key={project.title}
              >
                <button
                  className="project-accordion-trigger"
                  onClick={() => setExpandedProject(expanded ? null : project)}
                  aria-expanded={expanded}
                >
                  <h3>{project.title}</h3>
                  <span className="project-accordion-toggle">
                    {expanded ? "Show less" : "Show more"}
                    <ChevronDown size={17} />
                  </span>
                </button>
                {expanded && (
                  <div className="project-accordion-body">
                    <div className="accordion-panel">
                      <div className="accordion-row">
                        <p>{project.description}</p>
                      </div>
                      <div className="accordion-row">
                        <ul>
                          {project.highlights.map(highlight => (
                            <li key={highlight}>
                              <Check size={14} />
                              {highlight}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="accordion-row">
                        <div className="tag-row">
                          {project.stack.map(item => (
                            <Badge variant="outline" key={item}>
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="accordion-row accordion-link-row">
                        <div className="project-actions accordion-actions">
                          <span className="project-type-label">
                            {project.type}
                          </span>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                          >
                            View on GitHub <Github size={14} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
      <section id="about" className="premium-section approach-section about-minimal">
        <div className="about-minimal-heading">
          <p className="micro-label">About me</p>
          <h2>
            Building systems<br />
            <em>with care.</em>
          </h2>
          <p className="about-heading-description">
            A Java backend developer turning complex ideas into dependable,
            well-structured software.
          </p>
        </div>
        <div className="about-minimal-grid">
          <figure className="about-portrait">
            <img src={profilePhoto} alt="Suman Bisunkhe" />
            <figcaption> Suman Bisunkhe / Java developer </figcaption>
          </figure>
          <div className="about-minimal-copy">
            <p className="about-minimal-lead">
              I am a Java backend developer focused on building secure APIs,
              reliable services, and software that remains easy to work with.
            </p>
            <p>
              My day-to-day work spans Java, Spring Boot, databases, and
              real-time systems. I value clear architecture, thoughtful
              security, and practical solutions that make a product stronger
              after it ships.
            </p>
            <dl className="about-details">
              <div><dt>Role</dt><dd>Java developer</dd></div>
              <div><dt>Focus</dt><dd>Backend systems and APIs</dd></div>
              <div><dt>Based</dt><dd>Nepal</dd></div>
            </dl>
          </div>
        </div>
      </section>
      <section id="skills" className="premium-section skills-section">
        <div className="section-lead">
          <div>
            <p className="micro-label">Tools in motion</p>
            <h2>
              The stack,
              <br />
              <em>in motion.</em>
            </h2>
          </div>
          <div className="skills-intro">
            <p>Technology behind the systems, always in motion.</p>
          </div>
        </div>
        <div className="skills-marquee">
          <div className="skills-marquee-track">
            {[...floatingSkills, ...floatingSkills].map(
              ([label, icon], index) => (
                <div
                  className="moving-skill"
                  key={`${label}-${index}`}
                  title={label}
                >
                  <i className={icon} />
                  <span>{label}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>
      <section id="experience" className="premium-section experience-section">
        <div className="section-lead">
          <div>
            <p className="micro-label">Where I shipped</p>
            <h2>
              Work with
              <br />
              <em>clear intent.</em>
            </h2>
          </div>
          <p>
            Hands-on backend development building services, APIs, and scalable
            Java applications at Qpixel.
          </p>
        </div>
        <div className="experience-layout-premium">
          <div className="experience-stamp">
            <span>QPIXEL</span>
            <strong>
              JAVA
              <br />
              BACKEND
            </strong>
            <small>2025 — now</small>
          </div>
          <div className="experience-list">
            {experiences.map((item, index) => (
              <article key={item.role}>
                <div className="experience-marker">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div>
                  <div className="experience-heading">
                    <h3>{item.role}</h3>
                    <span className="experience-period">{item.period}</span>
                  </div>
                  <p className="experience-company">{item.company}</p>
                  <p className="experience-focus">{item.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <footer id="contact" className="premium-footer">
        <div className="contact-section">
          <div className="contact-inner">
            <div className="contact-copy">
              <p className="micro-label">Professional enquiries</p>
              <h2>
                Let’s make it
                <br />
                <em>dependable.</em>
              </h2>
              <p>
                Open to conversations about backend engineering, APIs, real-time
                systems, and thoughtful product development.
              </p>
            </div>
            <div className="contact-action">
              <a
                className="contact-email"
                href="mailto:sumanbisunkhe304@gmail.com"
              >
                sumanbisunkhe304@gmail.com <ArrowUpRight size={20} />
              </a>
              <span>Email me to get in touch</span>
            </div>
          </div>
          <div className="footer-contact">
            <a
              href="https://github.com/sumanbisunkhe"
              target="_blank"
              rel="noreferrer"
            >
              <ContactGitIcon />
              <span>
                <small>Code and projects</small>GitHub
              </span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href="https://linkedin.com/in/sumanbisunkhe"
              target="_blank"
              rel="noreferrer"
            >
              <ContactLinkedInIcon />
              <span>
                <small>Professional network</small>LinkedIn
              </span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href="https://t.me/sumanbisunkhe"
              target="_blank"
              rel="noreferrer"
            >
              <ContactTelegramIcon />
              <span>
                <small>Instant messaging</small>Telegram
              </span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
        <div className="footer-base">
          <span>
            © 2026 Suman Bisunkhe. <i>All rights reserved</i>
          </span>
          <nav>
            {[
              ["work", "Work"],
              ["about", "About"],
              ["skills", "Skills"],
              ["experience", "Experience"],
              ["contact", "Contact"],
            ].map(([id, label]) => (
              <button key={id} onClick={() => scrollTo(id)}>
                {label}
              </button>
            ))}
          </nav>
        </div>
      </footer>
    </main>
  );
}
