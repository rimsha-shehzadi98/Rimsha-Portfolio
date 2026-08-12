const services = [
    { num: "01", title: "Computer vision", desc: "Detection, classification, and segmentation models — from dataset prep to deployment." },
    { num: "02", title: "Embedded ML", desc: "Running models on constrained hardware like ESP32-CAM with Edge Impulse." },
    { num: "03", title: "Full-stack builds", desc: "React front ends wired to real ML backends — dashboards, demos, tools." },
    { num: "04", title: "NLP", desc: "Text classification and language pipelines built as part of coursework and projects." },
];

export default function Services() {
    return (
        <section id="services">
            <div className="wrap">
                <div className="sec-label">02 / what i do</div>
                <div className="sec-title">Where I help</div>
                <div className="panels">
                    {services.map((s) => (
                        <div className="panel" key={s.num}>
                            <div className="pnum">{s.num}</div>
                            <div className="ptitle">{s.title}</div>
                            <div className="pdesc">{s.desc}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}