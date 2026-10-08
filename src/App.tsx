import './App.css'

function App() {
  return (
    <div className="portfolio">
      {/* Navigation */}
      <header className="navbar">
        <div className="container nav-content">
          <a href="#home" className="logo">
            L<span>.</span>
          </a>

          <nav>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <main>
        <section id="home" className="hero-section">
          <div className="container hero-content">
            <div className="hero-text">
              <p className="eyebrow">HELLO, I'M</p>

              <h1>
                BRIAN GITONGA
                <br />
                <span>IT & Software</span>
                <br />
                Professional.
              </h1>

              <p className="hero-description">
                Dedicated and technically skilled IT Technical Support Professional with hands-on
                experience in hardware and software troubleshooting, network support, system
                configuration, installation, maintenance, and end-user assistance.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="primary-button">
                  View My Work
                </a>
                <a
                  href="/Brian-Gitonga-CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="cv-download-button"
                  aria-label="View Brian-Gitonga-CV.pdf"
                >
                  <svg
                    className="cv-download-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" />
                  </svg>
                  View CV
                </a>
                <a href="#contact" className="secondary-button">
                  Contact Me
                </a>
              </div>

              <div className="social-links">
                <a href="https://github.com/briantosh" aria-label="GitHub">
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/brian-gitonga-a07686355/" aria-label="LinkedIn">
                  LinkedIn
                </a>
                <a href="mailto:brayangitonga001@gmail.com" aria-label="Email">
                  Email
                </a>
              </div>
            </div>

            <div className="hero-card">
              <div className="profile-glow"></div>

              <div className="profile-image">
                <span>B</span>
              </div>

              <div className="floating-card card-one">
                <strong>3+</strong>
                <small>Projects</small>
              </div>

              <div className="floating-card card-two">
                <strong>IT</strong>
                <small>Technical</small>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">ABOUT ME</p>
              <h2>Building technology that solves real problems.</h2>
            </div>

            <div className="about-grid">
              <div className="about-text">
                <p>
                  I am a Computer Science professional with an interest in
                  Cybersecurity, IT systems, Web development, technical support and
                  business technology.
                </p>

                <p>
                  My experience covers application development, computer
                  systems, network technologies, IT equipment, troubleshooting,
                  and technical documentation.
                </p>

                <p>
                  I enjoy combining technical knowledge with analytical
                  thinking to design reliable and practical solutions.
                </p>
              </div>

              <div className="about-stats">
                <div className="stat">
                  <strong>03+</strong>
                  <span>Projects</span>
                </div>

                <div className="stat">
                  <strong>10+</strong>
                  <span>Technologies</span>
                </div>

                <div className="stat">
                  <strong>100%</strong>
                  <span>Commitment</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section skills-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MY EXPERTISE</p>
              <h2>Skills & Technologies</h2>
            </div>

            <div className="skills-grid">
              <div className="skill-card">
                <div className="skill-icon">&lt;/&gt;</div>
                <h3>Software Development</h3>
                <p>
                  Building responsive applications and practical software
                  solutions.
                </p>

                <div className="tags">
                  <span>React</span>
                  <span>TypeScript</span>
                  <span>Kotlin</span>
                  <span>Python</span>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-icon">⚙</div>
                <h3>IT Support</h3>
                <p>
                  Hardware diagnostics, operating systems, software
                  installation and technical troubleshooting.
                </p>

                <div className="tags">
                  <span>Windows</span>
                  <span>Hardware</span>
                  <span>Printers</span>
                  <span>Diagnostics</span>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-icon">⌘</div>
                <h3>Networking & Security</h3>
                <p>
                  Understanding network infrastructure, endpoint security and
                  enterprise IT environments.
                </p>

                <div className="tags">
                  <span>Networking</span>
                  <span>Security</span>
                  <span>TCP/IP</span>
                  <span>VLANs</span>
                </div>
              </div>

              <div className="skill-card">
                <div className="skill-icon">▣</div>
                <h3>IT Procurement</h3>
                <p>
                  Technical evaluation of IT equipment, tender analysis and
                  solution requirements.
                </p>

                <div className="tags">
                  <span>Tenders</span>
                  <span>RFPs</span>
                  <span>Technical Specs</span>
                  <span>Analysis</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">MY WORK</p>
              <h2>Featured Projects</h2>
            </div>

            <div className="projects-grid">
              <article className="project-card">
                <div className="project-image hospital">
                  <span>HMS</span>
                </div>

                <div className="project-content">
                  <p className="project-type">ANDROID APPLICATION</p>
                  <h3>Hospital Management System</h3>

                  <p>
                    A mobile healthcare management application featuring
                    authentication, doctor booking, appointments and medicine
                    management.
                  </p>

                  <div className="project-tags">
                    <span>Kotlin</span>
                    <span>Android</span>
                    <span>SQLite</span>
                  </div>

                  <a
                    href="https://github.com/briantosh"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View Project →
                  </a>
                </div>
              </article>

              <article className="project-card">
                <div className="project-image portfolio-project">
                  <span>WEB</span>
                </div>

                <div className="project-content">
                  <p className="project-type">WEB APPLICATION</p>
                  <h3>Modern Portfolio</h3>

                  <p>
                    A responsive personal portfolio built with React,
                    TypeScript and Vite to showcase technical skills and
                    professional projects.
                  </p>

                  <div className="project-tags">
                    <span>React</span>
                    <span>TypeScript</span>
                    <span>Vite</span>
                  </div>

                  <a
                    href="https://github.com/briantosh"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View Project →
                  </a>
                </div>
              </article>

              <article className="project-card">
                <div className="project-image flight">
                  <span>OBAS</span>
                </div>

                <div className="project-content">
                  <p className="project-type">WEB SYSTEM</p>
                  <h3>Online Bursary system</h3>

                  <p>
                    A web-based platform designed for students to apply for bursaries,
                  payments and digital itineraries.
                  </p>

                  <div className="project-tags">
                    <span>JavaScript</span>
                    <span>React</span>
                    <span>MySQL</span>
                  </div>

                  <a
                    href="https://github.com/briantosh"
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    View Project →
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="section experience-section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">EXPERIENCE</p>
              <h2>What I Offer</h2>
            </div>

            <div className="experience-list">
              <div className="experience-item">
                <span className="experience-number">01</span>
                <div>
                  <h3>Cybersecurity solutions</h3>
                  <p>
                    Diagnose hardware and software problems systematically and
                    develop practical cybersecuritysolutions.
                  </p>
                </div>
              </div>

              <div className="experience-item">
                <span className="experience-number">02</span>
                <div>
                  <h3>Software Engineering</h3>
                  <p>
                    Design and develop applications using modern development
                    frameworks and programming languages.
                  </p>
                </div>
              </div>

              <div className="experience-item">
                <span className="experience-number">03</span>
                <div>
                  <h3>Technical Analysis & Problem Solving</h3>
                  <p>
                    Analyze technical requirements, specifications and IT
                    solutions to support informed decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        {/* Contact */}
        <section id="contact" className="contact-section">
          <div className="container contact-container">

            <div className="contact-intro">
              <p className="eyebrow">GET IN TOUCH</p>

              <h2>
                Let's build something
                <span> great together.</span>
              </h2>

              <p className="contact-description">
                Whether you have a software project, IT challenge, technical
                requirement, procurement opportunity, or simply want to discuss
                an idea, feel free to reach out.
              </p>

              <div className="contact-details">

                <a
                  href="mailto:brayangitonga001@gmail.com"
                  className="contact-detail"
                >
                  <div className="contact-icon">✉</div>

                  <div>
                    <small>Email</small>
                    <strong>brayangitonga001@gmail.com</strong>
                  </div>
                </a>

                <a
                  href="tel:+254712345678"
                  className="contact-detail"
                >
                  <div className="contact-icon">☎</div>

                  <div>
                    <small>Phone</small>
                    <strong>0796029423</strong>
                  </div>
                </a>

                <a
                  href="https://wa.me/254796029423"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail"
                >
                  <div className="contact-icon">💬</div>

                  <div>
                    <small>WhatsApp</small>
                    <strong>Chat with me</strong>
                  </div>
                </a>

              </div>

              <div className="availability">
                <span className="availability-dot"></span>
                <div>
                  <strong>Available for opportunities</strong>
                  <small>Open to projects, collaborations and IT opportunities</small>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-card">

              <div className="form-header">
                <h3>Send Me a Message</h3>
                <p>
                  Fill in the form and I'll get back to you as soon as possible.
                </p>
              </div>

              <form
                action="mailto:brayangitonga001@gmail.com"
                method="POST"
                encType="text/plain"
              >

                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="name">Your Name</label>

                    <input
                      type="text"
                      id="name"
                      name="Name"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>

                    <input
                      type="email"
                      id="email"
                      name="Email"
                      placeholder="you@example.com"
                      required
                    />
                  </div>

                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>

                  <input
                    type="text"
                    id="subject"
                    name="Subject"
                    placeholder="What would you like to discuss?"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>

                  <textarea
                    id="message"
                    name="Message"
                    rows={6}
                    placeholder="Tell me about your project or enquiry..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="primary-button contact-submit">
                  Send Message →
                </button>

              </form>
            </div>

          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="container footer-content">
          <div>
            <a href="#home" className="logo">
              B<span>.</span>
            </a>
            <p>IT & Software Professional</p>
          </div>

          <p>© 2026 B. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App