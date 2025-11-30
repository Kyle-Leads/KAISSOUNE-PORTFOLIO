import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code, Database, BarChart, Cpu } from 'lucide-react';

const Section = ({ title, children, id }) => (
    <motion.section
        id={id}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="section"
    >
        <h2 className="section-title">{title}</h2>
        {children}
    </motion.section>
);

const ProjectCard = ({ title, description, tags }) => (
    <motion.div
        whileHover={{ scale: 1.02 }}
        className="card project-card"
    >
        <h3>{title}</h3>
        <div className="project-content">
            {description.map((item, index) => (
                <p key={index}>• {item}</p>
            ))}
        </div>
        <div className="tags">
            {tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
            ))}
        </div>
    </motion.div>
);

const SkillCategory = ({ title, skills, icon: Icon }) => (
    <div className="skill-category">
        <div className="skill-header">
            {Icon && <Icon size={24} />}
            <h3>{title}</h3>
        </div>
        <ul className="skill-list">
            {skills.map((skill, index) => (
                <li key={index}>{skill}</li>
            ))}
        </ul>
    </div>
);

const PortfolioContent = () => {
    return (
        <div className="content-container">
            <nav className="navbar">
                <div className="nav-logo">KAISSOUNE ALI SOUF</div>
                <div className="nav-links">
                    <a href="#about">About</a>
                    <a href="#skills">Skills</a>
                    <a href="#projects">Projects</a>
                    <a href="#experience">Experience</a>
                    <a href="#contact">Contact</a>
                </div>
            </nav>

            <header className="hero">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="hero-content"
                >
                    <h1>Computer Engineering & <br />Full-Stack Development</h1>
                    <p className="subtitle">
                        Multidisciplinary Engineer | Data Scientist | Visual Communicator
                    </p>
                    <div className="hero-buttons">
                        <a href="#contact" className="btn primary">Get in Touch</a>
                        <a href="#projects" className="btn secondary">View Work</a>
                    </div>
                </motion.div>
            </header>

            <div className="main-content">
                <Section id="about" title="Profile Summary">
                    <p className="summary-text">
                        Multidisciplinary <strong>Computer Engineering graduate (B.Tech 2023)</strong> with strong abilities in <strong>full‑stack development (Node.js, Express, JavaScript, MySQL)</strong>, <strong>Python data analysis</strong>, <strong>dashboard creation</strong>, <strong>physics simulation with Python & JavaScript</strong>, and <strong>graphic design</strong>. Skilled in modern digital tools, capable of producing professional visuals and technical solutions for institutions. Fast learner and adaptable.
                    </p>
                </Section>

                <Section id="skills" title="Key Skills">
                    <div className="skills-grid">
                        <SkillCategory
                            title="Full-Stack & Web"
                            icon={Code}
                            skills={[
                                "Node.js, Express.js, REST APIs",
                                "JavaScript (Advanced) - DOM, Async",
                                "HTML5, CSS3, Bootstrap",
                                "React, Vite",
                                "Git & GitHub"
                            ]}
                        />
                        <SkillCategory
                            title="Data & Analysis"
                            icon={BarChart}
                            skills={[
                                "Python (Pandas, NumPy)",
                                "Data Visualization (Plotly, Dash)",
                                "Streamlit",
                                "MySQL & SQL Optimization",
                                "Machine Learning (Scikit-learn)"
                            ]}
                        />
                        <SkillCategory
                            title="Simulation & Visuals"
                            icon={Cpu}
                            skills={[
                                "Physics/Math Modeling (Python/JS)",
                                "Graphic Design (Canva, Figma)",
                                "Draw.io Graphics",
                                "Scientific Visualization"
                            ]}
                        />
                    </div>
                </Section>

                <Section id="projects" title="Recent Projects">
                    <div className="projects-grid">
                        <ProjectCard
                            title="Student Management API"
                            description={[
                                "CRUD operations, authentication, role-based access.",
                                "MySQL database integration.",
                                "Clean REST architecture."
                            ]}
                            tags={["Node.js", "Express", "MySQL"]}
                        />
                        <ProjectCard
                            title="Interactive Budget Dashboard"
                            description={[
                                "Developed with Plotly Dash.",
                                "KPIs, revenue/expense trends, filters.",
                                "Real-time data visualization."
                            ]}
                            tags={["Python", "Dash", "Plotly"]}
                        />
                        <ProjectCard
                            title="Physics Simulation Tools"
                            description={[
                                "Motion, forces, mechanics animations.",
                                "Built with JS canvas and Python plotting.",
                                "Educational tools for physics concepts."
                            ]}
                            tags={["JavaScript", "Canvas", "Python"]}
                        />
                        <ProjectCard
                            title="Communication Data Analytics"
                            description={[
                                "Visual reports on telecom data.",
                                "Automated graphics and PDF summaries.",
                                "Utilized Scikit-learn for prediction models."
                            ]}
                            tags={["Python", "Pandas", "Scikit-learn"]}
                        />
                    </div>
                </Section>

                <Section id="tools" title="Tools & Technologies">
                    <div className="tools-list">
                        <span className="tool-item">Node.js</span>
                        <span className="tool-item">Express.js</span>
                        <span className="tool-item">MySQL Workbench</span>
                        <span className="tool-item">Postman</span>
                        <span className="tool-item">GitHub</span>
                        <span className="tool-item">Canva Pro</span>
                        <span className="tool-item">Figma</span>
                        <span className="tool-item">Drawio</span>
                        <span className="tool-item">Python</span>
                        <span className="tool-item">Pandas/NumPy</span>
                        <span className="tool-item">Plotly/Dash</span>
                        <span className="tool-item">Streamlit</span>
                        <span className="tool-item">Sleek AI</span>
                        <span className="tool-item">Excel</span>
                        <span className="tool-item">Excel VBA</span>
                        <span className="tool-item">JS Canvas</span>
                    </div>
                </Section>

                <Section id="experience" title="Experience & Education">
                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-date">2023 – Present</div>
                            <div className="timeline-content">
                                <h3>Freelance Full‑Stack & Data Engineer</h3>
                                <p>Built APIs with Node.js & Express. Created dashboards and analytical tools. Designed presentations and institutional visuals.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">Education</div>
                            <div className="timeline-content">
                                <h3>Teaching & Technical Support</h3>
                                <p>Demonstrated physics concepts with Python/JavaScript. Supported community education projects.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">2023</div>
                            <div className="timeline-content">
                                <h3>B.Tech in Computer Engineering </h3>
                                <p>Graduated with strong foundation in engineering principles.</p>
                            </div>
                        </div>
                    </div>
                </Section>

                <Section id="contact" title="Contact Me">
                    <div className="contact-container">
                        <a href="mailto:kaissouneali1@gmail.com" className="contact-link">
                            <Mail /> kaissouneali1@gmail.com
                        </a>
                        <a href="tel:+2694457642" className="contact-link">
                            <Phone /> +269 445 76 42
                        </a>
                        <a href="https://www.linkedin.com/in/kaissoune-a-57a9991a2/" className="contact-link">
                            <Linkedin /> kaissoune-a-57a9991a2
                        </a>
                        <a href="https://github.com/kaissounealisouf" className="contact-link">
                            <Github /> GitHub Profile
                        </a>
                    </div>
                </Section>
            </div>

            <footer className="footer">
                <p>&copy; 2025 Kaissoune Ali. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default PortfolioContent;
