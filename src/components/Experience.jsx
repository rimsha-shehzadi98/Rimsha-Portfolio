const timeline = [
    {
        date: "Aug 2026 — Present",
        role: "Web Developer Intern",
        org: "Arch Technologies",
        desc: "Building and shipping front-end features as part of the web team.",
    },
    {
        date: "Jun — Jul 2026",
        role: "AI Engineer Intern",
        org: "DecodeLabs",
        desc: "Remote internship focused on applied AI engineering work.",
    },
    {
        date: "Graduate",
        role: "Software Engineering",
        org: "GCUF",
        desc: "Final year project: AI-based skin lesion detection on embedded hardware.",
    },
];

export default function Experience() {
    return (
        <section id="experience">
            <div className="wrap">
                <div className="sec-label">04 / experience</div>
                <div className="sec-title">Where I've worked</div>

                <div className="exp-timeline">
                    {timeline.map((t) => (
                        <div className="exp-row" key={t.role + t.date}>
                            <div className="exp-date">{t.date}</div>
                            <span className="exp-dot" />
                            <div className="exp-card">
                                <div className="exp-role">{t.role}</div>
                                <div className="exp-org">{t.org}</div>
                                <p className="exp-desc">{t.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}