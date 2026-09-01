import fypImg from "../assets/projects/fyp.png";
import noseprintImg from "../assets/projects/noseprint.png";
import chatbotImg from "../assets/projects/chatbot.png";
import ttsImg from "../assets/projects/tts.png";
import angvoImg from "../assets/projects/angvo.png";
import gameImg from "../assets/projects/game.png";
import loginFormImg from "../assets/projects/login-form.png";
import broPortImg from "../assets/projects/bro-port.png";

const categoryLabels = {
    "computer-vision": "Computer Vision",
    embedded: "Embedded AI",
    "ai-nlp": "AI / NLP",
    biometrics: "Biometrics",
    web: "Web Dev",
    desktop: "Desktop App",
    game: "Game Dev",
};

const projects = [
    {
        category: "embedded",
        title: "AI Skin Lesion Detection",
        desc: "Final year project - a binary classifier (nevus vs. BCC) trained on a balanced subset of HAM10000 and deployed entirely on ESP32-CAM hardware via Edge Impulse's FOMO/MobileNetV2 pipeline, running end-to-end in ~330ms for under $8 in hardware cost.",
        stack: ["Edge Impulse", "ESP32-CAM", "TinyML"],
        github: "https://github.com/rimsha-shehzadi98",
        image: fypImg,
    },
    {
        category: "biometrics",
        title: "Dog Noseprint Identification",
        desc: "Placeholder - tell me the real approach (dataset, model, accuracy, deployment) and I'll write this up properly.",
        stack: ["Add tech stack"],
        github: "https://github.com/rimsha-shehzadi98",
        image: noseprintImg,
    },
    {
        category: "ai-nlp",
        title: "Rule-Based AI Chatbot",
        desc: "A Python chatbot built during an AI engineering internship, using intent matching, keyword recognition, and NLP preprocessing (tokenization, text normalization) to drive a modular, rule-based conversation flow.",
        stack: ["Python", "NLP", "Intent Matching"],
        github: "https://github.com/rimsha-shehzadi98",
        image: chatbotImg,
    },
    {
        category: "ai-nlp",
        title: "Text-to-Speech Converter",
        desc: "A browser-based app that converts typed text into natural-sounding speech using the Web Speech API, with voice selection and playback controls.",
        stack: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/rimsha-shehzadi98/Text-to-speech-converter",
        image: ttsImg,
    },
    {
        category: "web",
        title: "Angvo Clone",
        desc: "A pixel-close front-end clone replicating the layout, styling, and interactive behavior of the Angvo landing page, built with vanilla HTML, CSS, and JavaScript.",
        stack: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/rimsha-shehzadi98/angvo-clone",
        image: angvoImg,
    },
    {
        category: "web",
        title: "Login Form",
        desc: "A styled login page with form validation and a clean, responsive UI, built with vanilla HTML and CSS.",
        stack: ["HTML", "CSS"],
        github: "https://github.com/rimsha-shehzadi98/login-form",
        image: loginFormImg,
    },
    {
        category: "web",
        title: "Portfolio for My Brother",
        desc: "A personal portfolio website designed and built for my brother - custom layout, styling, and content structure tailored to his profile.",
        stack: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/rimsha-shehzadi98",
        image: broPortImg,
    },
    {
        category: "game",
        title: "Number Guessing Game",
        desc: "A simple interactive game where the player guesses a randomly generated number with hint-based feedback.",
        stack: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/rimsha-shehzadi98/Number-Guessing-Game",
        image: gameImg,
    },
];

function ProjectRow(props) {
    var project = props.project;
    var index = props.index;
    var isReverse = index % 2 === 1;

    return (
        <article className={"project-row " + (isReverse ? "project-row-reverse" : "")}>
            <div className="project-media">
                <div className={"project-media-inner banner-" + project.category}>
                    {project.image ? (
                        <img
                            src={project.image}
                            alt={project.title}
                            className="project-media-img"
                        />
                    ) : (
                        <>
                            <span className="project-media-glyph" aria-hidden="true">
                                {project.title.charAt(0)}
                            </span>
                            <span className="project-media-hint">Add project image</span>
                        </>
                    )}
                </div>
                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-media-github"
                    onClick={function (e) { e.stopPropagation(); }}
                >
                    <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor">
                        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
                    </svg>
                </a>
            </div>

            <div className="project-content">
                <div className="project-meta-row">
                    <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="project-pill">
                        {categoryLabels[project.category] || project.category}
                    </span>
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-stack">
                    {project.stack.map(function (s) {
                        return <span key={s}>{s}</span>;
                    })}
                </div>
                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                >
                    View repository
                    <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </a>
            </div>
        </article>
    );
}

export default function Projects() {
    return (
        <section id="work">
            <div className="wrap">
                <div className="proj-head">
                    <div className="sec-label">03 / selected work</div>
                    <div className="sec-title">Projects</div>
                </div>
                <div className="proj-count">
                    {String(projects.length).padStart(2, "0")} projects - code, models and shipped tools
                </div>
                <div className="proj-list">
                    {projects.map(function (p, i) {
                        return <ProjectRow project={p} index={i} key={p.title} />;
                    })}
                </div>
            </div>
        </section>
    );
}