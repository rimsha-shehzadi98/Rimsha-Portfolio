import {
    SiPython,
    SiCplusplus,
    SiOpenjdk,
    SiSharp,
    SiPytorch,
    SiOpencv,
    SiReact,
    SiJavascript,
    SiHtml5,
    SiGit,
    SiArduino,
    SiAnaconda,
} from "react-icons/si";

const skills = [
    { name: "Python", category: "Language", icon: SiPython, initial: "Py", color: "#3776AB" },
    { name: "C++", category: "Language", icon: SiCplusplus, initial: "C++", color: "#00599C" },
    { name: "Java", category: "Language", icon: SiOpenjdk, initial: "J", color: "#EA2D2E" },
    { name: "C#", category: ".NET based development", icon: SiSharp, initial: "C#", color: "#9B4F96" },
    { name: "PyTorch", category: "AI / Deep Learning", icon: SiPytorch, initial: "PT", color: "#EE4C2C" },
    { name: "OpenCV", category: "Computer Vision", icon: SiOpencv, initial: "CV", color: "#5C3EE8" },
    { name: "YOLOv8", category: "Object Detection", icon: null, initial: "Y8", color: "#111827" },
    { name: "Edge Impulse", category: "AI on Edge", icon: null, initial: "EI", color: "#0EA5E9" },
    { name: "React", category: "Frontend Library", icon: SiReact, initial: "R", color: "#61DAFB" },
    { name: "JavaScript", category: "Scripting language", icon: SiJavascript, initial: "JS", color: "#F0DB4F" },
    { name: "HTML / CSS", category: "Markup & Styling", icon: SiHtml5, initial: "H5", color: "#E44D26" },
    { name: "Git & GitHub", category: "Version Control", icon: SiGit, initial: "Git", color: "#181717" },
    { name: "Arduino IDE", category: "Embedded", icon: SiArduino, initial: "Ar", color: "#00979D" },
    { name: "Visual Studio", category: "IDE", icon: null, initial: "VS", color: "#5C2D91" },
    { name: "Anaconda", category: "Data Science", icon: SiAnaconda, initial: "An", color: "#44A833" },
];

export default function Skills() {
    return (
        <section id="skills" className="skills-section">
            <div className="wrap">
                <div className="skills-bento-layout">
                    <div className="skills-intro">
                        <span className="skills-num">02</span>
                        <div className="sec-label">Toolkit</div>
                        <h3>Technologies I work with</h3>
                        <p>A curated set of technologies, tools and platforms I use to build intelligent and scalable solutions.</p>
                    </div>

                    <div className="bento-grid">
                        {skills.map((s) => {
                            const Icon = s.icon;
                            return (
                                <div className="bento-card" key={s.name}>
                                    <div className="bento-top">
                                        <div className="bento-icon" style={{ background: s.color }}>
                                            {Icon ? <Icon color="#fff" size={18} /> : s.initial}
                                        </div>
                                        <span className="bento-dot" style={{ background: s.color }}></span>
                                    </div>
                                    <div className="bento-name">{s.name}</div>
                                    <div className="bento-category">{s.category}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}