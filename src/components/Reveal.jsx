import useReveal from "../hooks/useReveal";

export default function Reveal({ children, delay = 0 }) {
    const [ref, visible] = useReveal();
    return (
        <div
            ref={ref}
            className={`reveal ${visible ? "reveal-visible" : ""}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
}