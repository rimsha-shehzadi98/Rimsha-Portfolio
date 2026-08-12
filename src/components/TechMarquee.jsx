import {
    SiPython,
    SiPytorch,
    SiOpencv,
    SiTensorflow,
    SiReact,
    SiJavascript,
    SiNodedotjs,
    SiPostgresql,
    SiCplusplus,
    SiGit,
    SiOpenjdk,
} from "react-icons/si";

const techs = [
    { name: "Python", icon: SiPython, color: "#3776AB" },
    { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
    { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
    { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "Java", icon: SiOpenjdk, color: "#EA2D2E" },
    { name: "C++", icon: SiCplusplus, color: "#00599C" },
    { name: "Git", icon: SiGit, color: "#F05032" },
];

export default function TechMarquee() {
    const track = [...techs, ...techs];

    return (
        <div className="marquee-wrap">
            <div className="wrap">
                <div className="marquee-section">
                    <div className="marquee-track">
                        {track.map((t, i) => (
                            <span className="marquee-item" key={i}>
                                <span
                                    className="marquee-icon"
                                    style={{ background: `${t.color}18`, color: t.color }}
                                >
                                    <t.icon size={16} />
                                </span>
                                {t.name}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}