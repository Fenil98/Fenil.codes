import { Github, Linkedin, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3 className="text-gradient">Fenil.codes</h3>
                        <p>Building scalable solutions and modern web experiences.</p>
                    </div>

                    <div className="footer-links">
                        <a href="https://github.com/Fenil98" target="_blank" rel="noreferrer" className="social-link">
                            <Github size={20} />
                        </a>
                        <a href="https://www.linkedin.com/in/fenil98/" target="_blank" rel="noreferrer" className="social-link">
                            <Linkedin size={20} />
                        </a>
                        <a href="mailto:fenilp2998@gmail.com" className="social-link">
                            <Mail size={20} />
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Fenil.codes. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
