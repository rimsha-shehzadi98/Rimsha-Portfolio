import cvImg from "../assets/services/computer-vision.png";
import embeddedImg from "../assets/services/embedded-ml.png";
import fullstackImg from "../assets/services/full-stack.png";
import nlpImg from "../assets/services/nlp.png";
import androidImg from "../assets/services/android.png";

const services = [
    { num: "01", title: "Computer vision", desc: "Detection, classification, and segmentation models — from dataset prep to deployment.", img: cvImg },
    { num: "02", title: "Embedded ML", desc: "Running models on constrained hardware like ESP32-CAM with Edge Impulse.", img: embeddedImg },
    { num: "03", title: "Full-stack builds", desc: "React front ends wired to real ML backends — dashboards, demos, tools.", img: fullstackImg },
    { num: "04", title: "NLP", desc: "Text classification and language pipelines built as part of coursework and projects.", img: nlpImg },
    { num: "05", title: "Android development", desc: "Native Android apps built with Kotlin, from UI to backend integration.", img: androidImg },
];

export default function Services() {
    return (
        <section id="services">
            <div className="wrap">
                <div className="sec-label">02 / what i do</div>
                <div className="sec-title">Where I help</div>
                <div className="panels">
                    {services.map((s) => (
                        <div
                            className="panel"
                            key={s.num}
                            style={{ backgroundImage: `url(${s.img})` }}
                        >
                            <div className="panel-overlay" />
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