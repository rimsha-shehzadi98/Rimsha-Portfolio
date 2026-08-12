const timeline = [
    { date: "Aug 2026 — present", title: "Web Developer Intern, Arch Technologies", desc: "Building and shipping front-end features as part of the web team." },
    { date: "Jun — Jul 2026", title: "AI Engineer Intern, DecodeLabs", desc: "Remote internship focused on applied AI engineering work." },
    { date: "Graduate", title: "Software Engineering, GCUF", desc: "Final year project: AI-based skin lesion detection on embedded hardware." },
];

export default function Experience() {
    return (
        <section id="experience">
            <div className="wrap">
                <div className="sec-label">04 / experience</div>
                <div className="sec-title">Where I've worked</div>
                <div className="timeline">
                    {timeline.map((t) => (
                        <div className="tl-item" key={t.title}>
                            <div className="tl-date">{t.date}</div>
                            <h4>{t.title}</h4>
                            <p>{t.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}