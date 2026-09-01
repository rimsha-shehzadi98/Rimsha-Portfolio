import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [logoError, setLogoError] = useState(false);

    useEffect(() => {
        function handleScroll() {
            setScrolled(window.scrollY > 8);
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={scrolled ? "scrolled" : ""}>
            <div className="wrap">
                <a href="#" className="logo">
                    {!logoError ? (
                        <img
                            src={logo}
                            alt="Rimsha Shehzadi"
                            onError={() => setLogoError(true)}
                        />
                    ) : (
                        "RS"
                    )}
                </a>
                <div className="navlinks">
                    <a href="#about">About</a>
                    <a href="#services">Services</a>
                    <a href="#work">Work</a>
                    <a href="#experience">Experience</a>
                </div>
                <a href="#contact" className="nav-cta">
                    Contact
                    <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </a>
            </div>
        </nav>
    );
}