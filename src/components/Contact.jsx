export default function Contact() {
    return (
        <section id="contact">
            <div className="wrap">
                <div className="sec-label">05 / contact</div>
                <div className="sec-title">Get in touch</div>

                <div className="contact-grid">
                    <div className="contact-info">
                        <h4>Let's build something</h4>
                        <p>Open to Software Engineer, AI Engineer, and Frontend roles — reach out if something fits.</p>

                        <div className="info-item">
                            <div className="info-label">Location</div>
                            <div className="info-value">Chiniot, Punjab, Pakistan</div>
                        </div>
                        <div className="info-item">
                            <div className="info-label">Email</div>
                            <div className="info-value">rimshashehzadi98@gmail.com</div>
                        </div>
                        <div className="info-item">
                            <div className="info-label">GitHub</div>
                            <div className="info-value">github.com/rimsha-shehzadi98</div>
                        </div>
                    </div>

                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-row">
                            <input type="text" placeholder="Your name" required />
                            <input type="email" placeholder="Your email" required />
                        </div>
                        <input type="text" placeholder="Subject" />
                        <textarea placeholder="Your message" rows="5" required></textarea>
                        <button type="submit" className="btn primary">Send message</button>
                    </form>
                </div>
            </div>
        </section>
    );
}