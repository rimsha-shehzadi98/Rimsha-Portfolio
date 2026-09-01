export default function About() {
    return (
        <section id="about" className="about-section">
            <div className="wrap">
                <div className="about-modern-grid">
                    <div className="about-intro">
                        <div className="about-heading">
                            <span className="skills-num">01</span>
                            <div className="sec-label">ABOUT</div>
                            <h2 className="about-main-title">
                                Building at the intersection of
                                <span>AI × software × reality.</span>
                            </h2>
                        </div>

                        <p className="about-lead">
                            I'm a recent Software Engineering graduate focused on{" "}
                            <strong>AI engineering</strong> and <strong>full-stack development</strong>.
                        </p>
                        <p className="about-description">
                            I build practical systems around computer vision, machine learning
                            and modern web technologies — from medical imaging models to
                            applications that connect intelligent models with usable interfaces.
                        </p>
                        <p className="about-description">
                            I care about more than just model accuracy. Clean pipelines,
                            intuitive interfaces and deployable solutions matter just as much.
                        </p>
                    </div>

                    <div className="about-details">
                        <div className="current-card-dark">
                            <div className="current-card-radar"></div>
                            <div className="current-label-dark">
                                <span className="current-indicator"><span></span></span>
                                Currently
                            </div>
                            <div className="current-role-dark">Web Developer Intern</div>
                            <div className="current-company-dark">@ Arch Technologies</div>
                            <div className="current-card-footer">
                                <i className="ti ti-briefcase"></i>
                                Building. Learning. Shipping.
                            </div>
                        </div>

                        <div className="modern-stats-two">
                            <div className="modern-stat">
                                <div className="modern-stat-icon">
                                    <i className="ti ti-school"></i>
                                </div>
                                <div className="modern-stat-num">2026</div>
                                <div className="modern-stat-label">Graduate</div>
                                <div className="modern-stat-sub">Bachelor of Science in Software Engineering</div>
                            </div>
                            <div className="modern-stat">
                                <div className="modern-stat-icon">
                                    <i className="ti ti-brain"></i>
                                </div>
                                <div className="modern-stat-num">AI / ML</div>
                                <div className="modern-stat-label">Core Focus</div>
                                <div className="modern-stat-sub">Computer Vision, Machine Learning</div>
                            </div>
                            <div className="modern-stat">
                                <div className="modern-stat-icon">
                                    <i className="ti ti-code"></i>
                                </div>
                                <div className="modern-stat-num">Web Dev</div>
                                <div className="modern-stat-label">Focus</div>
                                <div className="modern-stat-sub">React, Node.js, Full-Stack</div>
                            </div>
                        </div>

                        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="about-resume-link">
                            <i className="ti ti-download"></i>
                            Download resume
                            <i className="ti ti-arrow-up-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}