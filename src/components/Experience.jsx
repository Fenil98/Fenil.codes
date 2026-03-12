import { Briefcase, Calendar, MapPin } from 'lucide-react';
import './Experience.css';

const Experience = () => {
    const experiences = [
        {
            company: 'Pandya Software Service Inc',
            location: 'Ottawa, Canada',
            role: 'Software Developer',
            period: 'Aug 2022 - Dec 2025',
            points: [
                'Architected and built scalable full-stack web applications using Node.js, React, and SQL/NoSQL databases.',
                'Designed RESTful APIs and dynamic user interfaces for high-performance enterprise systems.',
                'Optimized database queries and implemented caching strategies, improving data retrieval speeds by over 30%.',
                'Contributed to system architecture design, encompassing database schema planning, ETL processes, access control, and security best practices.'
            ]
        },
        {
            company: 'Windsor Regional Hospital',
            location: 'Windsor, Canada',
            role: 'Software Developer Intern',
            period: 'Aug 2021 - Aug 2022',
            points: [
                'Developed full-stack internal tools to aggregate metrics across diverse hospital departments (e.g., ED, Cancer center, OT).',
                'Integrated external data sources via APIs (Cerner system) into a unified dashboard, optimizing the reporting pipeline.',
                'Engineered automation scripts and custom user forms using VBA and Python, accelerating data entry and processing efficiency.',
                'Adhered strictly to data privacy and ethical concerns (5 Cs) when handling sensitive real-time data.'
            ]
        }
    ];

    return (
        <section id="experience" className="experience">
            <div className="container">
                <h2 className="section-title">
                    <span>Experience</span>
                </h2>

                <div className="timeline">
                    {experiences.map((exp, index) => (
                        <div key={index} className="timeline-item animate-fade-in" style={{ animationDelay: `${index * 0.2}s` }}>
                            <div className="timeline-dot">
                                <Briefcase size={20} />
                            </div>

                            <div className="timeline-content glass-panel">
                                <div className="timeline-header">
                                    <div>
                                        <h3 className="timeline-role">{exp.role}</h3>
                                        <h4 className="timeline-company text-gradient">{exp.company}</h4>
                                    </div>
                                    <div className="timeline-meta">
                                        <div className="meta-item">
                                            <Calendar size={16} />
                                            <span>{exp.period}</span>
                                        </div>
                                        <div className="meta-item">
                                            <MapPin size={16} />
                                            <span>{exp.location}</span>
                                        </div>
                                    </div>
                                </div>

                                <ul className="timeline-points">
                                    {exp.points.map((point, i) => (
                                        <li key={i}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
