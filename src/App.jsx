import React, { useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import TypingText from './components/TypingText';
import CertGallery from './components/CertGallery';
import './App.css';

function App() {
    const [projectSearch, setProjectSearch] = useState('');

    const projects = [
        "A to Z Invention", "ABIT LOGIN PAGE", "ABIT Project Electric Vehicle", "Adv Clock", "Ai Tools", "Ai Faces",
        "Animated WebSlider", "ASCII Art Generator", "Atoms", "Be a Asus Lover", "ASUS Frontend Website",
        "Campus Connect Dating Web", "Christmas Lights With Functional And Operating Music", "Chrome UI", "Circle Circle Me",
        "Circle of Blossoms", "Circle up Down", "CLONE JOURNEY WEBSITE", "Collage Managment System",
        "Construction Website", "Documents", "empty", "FOR YOU", "Face Regonitation", "Gesture Image zoom",
        "Gesture Palm Scan", "GF GIFT", "Hacker Scammer", "Hacker Theme", "Happy Teacher Day",
        "Happy Valentine Day", "Infinite Programming", "Invisticate NyayQuest Game", "Jordus AI", "Js Clock", "Law Portal Demo",
        "Linklist", "MAGIC GIFT MESSAGE", "Ministry Of India Clone", "Motion Detection", "my Web",
        "My Own Application", "My Aradhya's Knowledge", "My Port Polio", "NFT Project", "OUR TEAM FORMATION",
        "Propose your crush", "Presentation", "Rakhi Special", "Samarth Classes", "Senapati's Creation",
        "Solar System 1", "Solar System", "Special Butterflies", "Spinning Ball",
        "Take My Car And Give Me Money", "Task Manager Project", "Truth And Evidence Based Law Portal", "The Echo of History",
        "The Amazing 3D Image Animation", "Visiting My Web", "Voice Assistant", "Wix Clone", "Zikzak", "Wordfy Dictionary Application",
        "Pornhub Clone", "ICIT Paper Presentation Project"
    ];

    const filteredProjects = projects.filter(proj =>
        proj.toLowerCase().includes(projectSearch.toLowerCase())
    );

    return (
        <>
            {/* Interactive Canvas Background */}
            <ParticleBackground />

            {/* Navigation */}
            <nav>
                <div className="logo glow-text">
                    WELCOME TO SURYAKANTA CREATION<span className="highlight">.</span>
                </div>
                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#projects">Inventions</a></li>
                    <li><a href="#credentials">Credentials</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>

            {/* Hero Section */}
            <section id="home" className="hero">
                <div className="hero-content">
                    <div className="profile-container">
                        <img src="/Comp1.jpg" alt="Suryakanta Senapati" className="profile-pic" />
                    </div>

                    <h3 className="glow-pink">Welcome to My Portfolio</h3>
                    <h1 className="glow-text">Suryakanta Senapati</h1>
                    <h2 className="typing-wrapper">
                        I am a <TypingText />
                    </h2>

                    <div className="btn-group">
                        <a href="#projects" className="btn">View Inventions</a>
                        <a href="/SURYAKANTA SENAPATI (resume).pdf" download className="btn btn-secondary">
                            <i className="fas fa-download" style={{ marginRight: '8px' }}></i> Resume
                        </a>
                    </div>
                </div>
            </section>

            {/* Why Best Section */}
            <section id="why-best">
                <h2 className="section-title glow-pink">Why My Projects Are Best</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <i className="fas fa-rocket"></i>
                        <h3>Futuristic Performance</h3>
                        <p>Optimized code that runs at light speed using advanced algorithms.</p>
                    </div>
                    <div className="feature-card">
                        <i className="fas fa-layer-group"></i>
                        <h3>Scalable Architecture</h3>
                        <p>Built to handle millions of users with robust backend logic.</p>
                    </div>
                    <div className="feature-card">
                        <i className="fas fa-paint-brush"></i>
                        <h3>Next-Gen UI/UX</h3>
                        <p>Designs that aren't just usable, but visually stunning and immersive.</p>
                    </div>
                    <div className="feature-card">
                        <i className="fas fa-shield-alt"></i>
                        <h3>Iron-Clad Security</h3>
                        <p>Implementing top-tier security protocols to protect data.</p>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects">
                <h2 className="section-title glow-text">My Projects & Creation</h2>
                <div className="project-scroll-wrapper">
                    {/* Search Field */}
                    <div className="project-search-container">
                        <input
                            type="text"
                            placeholder="Search Inventions..."
                            className="project-search-input"
                            value={projectSearch}
                            onChange={(e) => setProjectSearch(e.target.value)}
                        />
                    </div>
                    <div className="scroll-container" id="project-list">
                        {filteredProjects.map((proj, idx) => (
                            <div key={idx} className="project-card">
                                <i className="fas fa-code" style={{ float: 'right', color: '#bc13fe' }}></i>
                                <div className="project-title">{proj}</div>
                                <div style={{ fontSize: '0.8rem', color: '#888', marginTop: '5px' }}>
                                    Web / App Project
                                </div>
                            </div>
                        ))}
                        {filteredProjects.length === 0 && (
                            <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#888', padding: '40px 0' }}>
                                No projects match your search query.
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Credentials Gallery Section */}
            <section id="credentials">
                <h2 className="section-title glow-pink">My Credentials</h2>
                <CertGallery />
            </section>

            {/* Access Source Code Section */}
            <section id="source-code" style={{ textAlign: 'center' }}>
                <h2 className="section-title glow-text">Access My Source Code & Network</h2>
                <div className="github-box">
                    <p>You can explore my repository, check my coding styles, or connect with me professionally on LinkedIn:</p>
                    <br />
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <a href="https://github.com/Suryakanta-Devx" target="_blank" rel="noopener noreferrer" className="btn">
                            <i className="fab fa-github" style={{ marginRight: '8px' }}></i> Visit My GitHub
                        </a>
                        <a href="https://www.linkedin.com/in/suryakant-senapati-48a606304/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                            <i className="fab fa-linkedin-in" style={{ marginRight: '8px' }}></i> Visit My LinkedIn
                        </a>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact">
                <h2 className="section-title glow-pink">Connect With Me</h2>

                <div className="contact-wrapper">
                    <a href="tel:7848817688" className="call-btn">
                        <i className="fas fa-phone-alt"></i>
                    </a>
                    <p style={{ marginTop: '15px' }}>+91 7848817688</p>
                </div>

                <div className="social-links">
                    <a href="https://www.instagram.com/go_with_senapati?igsh=MTh6aXAxdnJwdnR5Zw==" target="_blank" rel="noopener noreferrer" className="social-icon">
                        <i className="fab fa-instagram"></i>
                    </a>
                    <a href="https://www.linkedin.com/in/suryakant-senapati-48a606304/" target="_blank" rel="noopener noreferrer" className="social-icon">
                        <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="mailto:senapatisuryakant4@gmail.com" className="social-icon">
                        <i className="fas fa-envelope"></i>
                    </a>
                </div>
            </section>

            {/* Footer */}
            <footer>
                <p>&copy; {new Date().getFullYear()} Suryakanta Senapati. Senapati's Creation.</p>
            </footer>
        </>
    );
}

export default App;
