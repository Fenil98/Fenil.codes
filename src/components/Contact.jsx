import { Mail, MapPin, Phone, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <h2 className="section-title">
                    <span>Get In Touch</span>
                </h2>

                <div className="contact-container glass-panel animate-fade-in">
                    <div className="contact-info">
                        <h3>Let's talk about your next project.</h3>
                        <p className="contact-desc">
                            Whether you have a question, a project idea, or just want to say hi,
                            I'll try my best to get back to you!
                        </p>

                        <div className="info-items">
                            <div className="info-item">
                                <div className="info-icon">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h4>Email</h4>
                                    <a href="mailto:fenilp2998@gmail.com">fenilp2998@gmail.com</a>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h4>Location</h4>
                                    <p>Surat, Gujarat</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input type="text" id="name" placeholder="John Doe" required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input type="email" id="email" placeholder="john@example.com" required />
                            </div>

                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <input type="text" id="subject" placeholder="Project Inquiry" required />
                            </div>

                            <div className="form-group full-width">
                                <label htmlFor="message">Message</label>
                                <textarea id="message" rows="5" placeholder="Tell me about your project..." required></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary submit-btn full-width">
                                Send Message
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
