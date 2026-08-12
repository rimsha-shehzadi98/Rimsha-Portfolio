import { useRef } from "react";

const projects = [
    {
        conf: "detection · 0.94",
        title: "Brain tumor MRI diagnosis",
        desc: "Deep learning pipeline classifying brain tumors from MRI scans, with a diagnostic dashboard for visual interpretation.",
        stack: ["Python", "OpenCV", "CV"],
    },
    {
        conf: "embedded · 0.91",
        title: "AI skin lesion detection",
        desc: "Final year project — real-time skin lesion detection running on ESP32-CAM hardware for low-cost, on-device diagnosis.",
        stack: ["Edge Impulse", "ESP32-CAM", "YOLOv8"],
    },
    {
        conf: "detection · 0.89",
        title: "SmartParkingAI",
        desc: "Aerial-view parking occupancy detection using YOLOv8s, built for real-time monitoring from drone or camera footage.",
        stack: ["YOLOv8s", "Python", "CV"],
    },
];

function Card({ project }) {
    const ref = useRef(null);

    function handleMove(e) {
        const r = ref.current.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const rx = ((y - r.height / 2) / r.height) * -6;
        const ry = ((x - r.width / 2) / r.width) * 6;
        ref.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    }

    function handleLeave() {
        ref.current.style.transform = "rotateX(0) rotateY(0)";
    }

    return (
        <div
            className="card"
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
        >
            <div className="corner c-tl"></div>
            <div className="corner c-tr"></div>
            <div className="corner c-bl"></div>
            <div className="corner c-br"></div>
            <div className="conf">{project.conf}</div>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className="stack">
                {project.stack.map((s) => (
                    <span key={s}>{s}</span>
                ))}
            </div>
        </div>
    );
}

export default function Projects() {
    return (
        <section id="work">
            <div className="wrap">
                <div className="sec-label">03 / selected work</div>
                <div className="sec-title">Projects</div>
                <div className="grid3">
                    {projects.map((p) => (
                        <Card project={p} key={p.title} />
                    ))}
                </div>
            </div>
        </section>
    );
}