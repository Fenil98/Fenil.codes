import { ArrowRight, Download } from 'lucide-react';
import resumePdf from '../assets/Fenil_Patel-Resume_sd_ind.pdf';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-background">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
            </div>

            <div className="container hero-container">
                <div className="hero-content animate-fade-in">
                    <div className="hero-badge">
                        <span className="pulse-dot"></span>
                        Available for new opportunities
                    </div>

                    <h1 className="hero-title">
                        Hi, I'm <br />
                        <span className="text-gradient">Fenil Patel</span>
                    </h1>

                    <h2 className="hero-subtitle">
                        Software Developer
                    </h2>

                    <p className="hero-description">
                        I craft scalable software architecture and build intuitive, engaging user experiences.
                        Data Analyst by education, specialized in Software Crafting by profession.
                    </p>

                    <div className="hero-cta">
                        <a href="https://github.com/Fenil98" className="btn btn-primary" target="_blank" rel="noreferrer">
                            View My Work
                            <ArrowRight size={20} />
                        </a>
                        <a href={resumePdf} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                            Download Resume
                            <Download size={20} />
                        </a>
                    </div>
                </div>

                <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <div className="code-window glass-panel">
                        <div className="window-header">
                            <div className="window-dots">
                                <span className="dot dot-red"></span>
                                <span className="dot dot-yellow"></span>
                                <span className="dot dot-green"></span>
                            </div>
                            <div className="window-title">developer.js</div>
                        </div>
                        <div className="window-body">
                            <pre><code>
                                <span className="keyword">const</span> <span className="variable">developer</span> = {'{'}
                                <span className="property">name</span>: <span className="string">'Fenil Patel'</span>,
                                <span className="property">role</span>: <span className="string">'Software Developer'</span>,
                                <span className="property">passions</span>: [<span className="string">'Clean Code'</span>, <span className="string">'UI/UX'</span>, <span className="string">'Scalability'</span>],
                                <span className="property">isCodingRightNow</span>: <span className="keyword">true</span>,
                                <span className="method">buildGreatThings</span>() {'{'}
                                <span className="keyword">return</span> <span className="keyword">this</span>.passions.map(<span className="argument">p</span> =&gt; <span className="function">create</span>(p));
                                {'}'}
                                {'}'};
                            </code></pre>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
