import { useEffect, useRef, useState } from "react";
import profileImg from "../assets/profile.png";

const FULL_NAME = "Rimsha Shehzadi";
const TAGLINE = "Building intelligent systems, from research to real interfaces.";

export default function Hero() {
    const photoRef = useRef(null);
    const [typedName, setTypedName] = useState("");
    const [typedTagline, setTypedTagline] = useState("");

    useEffect(() => {
        let i = 0;
        const nameInterval = setInterval(() => {
            i++;
            setTypedName(FULL_NAME.slice(0, i));
            if (i >= FULL_NAME.length) {
                clearInterval(nameInterval);
                let j = 0;
                const taglineInterval = setInterval(() => {
                    j++;
                    setTypedTagline(TAGLINE.slice(0, j));
                    if (j >= TAGLINE.length) clearInterval(taglineInterval);
                }, 22);
            }
        }, 80);
        return () => clearInterval(nameInterval);
    }, []);

    function handleMove(e) {
        const r = photoRef.current.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const rx = ((y - r.height / 2) / r.height) * -14;
        const ry = ((x - r.width / 2) / r.width) * 14;
        photoRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
    }

    function handleLeave() {
        photoRef.current.style.transform = "rotateX(0) rotateY(0) scale(1)";
    }

    return (
        <section className="hero-section">
            <div className="floating-stars">
                <svg className="star star-1" viewBox="0 0 24 24" fill="none"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor" /></svg>
                <svg className="star star-2" viewBox="0 0 24 24" fill="none"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor" /></svg>
                <svg className="star star-3" viewBox="0 0 24 24" fill="none"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor" /></svg>
                <svg className="star star-4" viewBox="0 0 24 24" fill="none"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor" /></svg>
                <svg className="star star-5" viewBox="0 0 24 24" fill="none"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="currentColor" /></svg>
            </div>

            <div className="wrap">
                <header className="hero">
                    <div>
                        <div className="eyebrow">Available for work</div>

                        <div className="hero-typed-name">
                            {typedName}
                            {typedName.length < FULL_NAME.length && <span className="caret">|</span>}
                        </div>

                        <p className="hero-tagline">
                            {typedTagline}
                            {typedTagline.length > 0 && typedTagline.length < TAGLINE.length && <span className="caret">|</span>}
                        </p>

                        <p className="hero-bio">
                            Curious by nature, I like taking an idea apart to see how it
                            works, then putting it back together as something people
                            can actually use.
                        </p>

                        <p className="hero-bio-note">
                            Currently exploring how AI can feel less like a black box
                            and more like a good collaborator.
                        </p>

                        <div className="hero-tags">
                            <span>AI / ML</span>
                            <span>Full-Stack</span>
                            <span>Computer Vision</span>
                        </div>

                        <div className="hero-cta">
                            <a href="#work" className="btn primary">View work</a>
                            <a href="#contact" className="btn ghost">Get in touch</a>
                        </div>
                    </div>

                    <div className="hero-photo-stage">
                        <div className="orbit-cluster">
                            <svg className="orbit-ring orbit-ring-lg" viewBox="0 0 140 140">
                                <defs>
                                    <linearGradient id="ringGradLg" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="var(--signal)" stopOpacity="0.05" />
                                        <stop offset="50%" stopColor="var(--signal)" stopOpacity="0.6" />
                                        <stop offset="100%" stopColor="var(--signal)" stopOpacity="0.05" />
                                    </linearGradient>
                                </defs>
                                <circle cx="70" cy="70" r="66" fill="none" stroke="url(#ringGradLg)" strokeWidth="1.5" />
                            </svg>
                            <div className="orbit-node orbit-node-1"><span className="orbit-dot dot-blue"></span></div>

                            <svg className="orbit-ring orbit-ring-sm" viewBox="0 0 90 90">
                                <defs>
                                    <linearGradient id="ringGradSm" x1="0%" y1="100%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="var(--mark)" stopOpacity="0.05" />
                                        <stop offset="50%" stopColor="var(--mark)" stopOpacity="0.65" />
                                        <stop offset="100%" stopColor="var(--mark)" stopOpacity="0.05" />
                                    </linearGradient>
                                </defs>
                                <circle cx="45" cy="45" r="42" fill="none" stroke="url(#ringGradSm)" strokeWidth="1.5" />
                            </svg>
                            <div className="orbit-node orbit-node-2"><span className="orbit-dot dot-orange"></span></div>
                        </div>

                        <div
                            className="hero-photo-3d"
                            ref={photoRef}
                            onMouseMove={handleMove}
                            onMouseLeave={handleLeave}
                        >
                            <div className="photo-ring"></div>
                            <img src={profileImg} alt="Rimsha Shehzadi" />
                            <div className="photo-glare"></div>
                        </div>

                        <div className="hero-mini-badge">
                            <span className="dot"></span> Software Engineer
                        </div>
                    </div>
                </header>
            </div>
        </section>
    );
}