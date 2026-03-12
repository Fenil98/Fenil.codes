import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';
import './Education.css';

const Education = () => {
    const education = [
        {
            degree: 'Data Analytics for Business',
            gpa: 'GPA: 3.7',
            institution: 'St. Clair College, ON, Canada',
            location: 'Windsor, Canada',
            period: 'May 2021 - Aug 2022'
        },
        {
            degree: 'Bachelor of Engineering in Computer Science',
            gpa: 'GPA: 8.1/10',
            institution: 'Mahavir Swami College of Engineering and Technology',
            location: 'Gujarat, India',
            period: 'June 2016 - Aug 2020'
        }
    ];

    const certifications = [
        {
            name: 'Google Data Analytics',
            issuer: 'Coursera',
            location: 'Windsor, Canada',
            date: 'June 2021'
        }
    ];

    return (
        <section id="education" className="education">
            <div className="container">
                <div className="edu-grid">

                    <div className="edu-section animate-fade-in">
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                            <span>Education</span>
                        </h2>

                        <div className="edu-cards">
                            {education.map((edu, index) => (
                                <div key={index} className="edu-card glass-panel">
                                    <div className="edu-icon-container">
                                        <GraduationCap size={28} className="edu-icon text-gradient" />
                                    </div>
                                    <div className="edu-content">
                                        <h3 className="edu-degree">
                                            {edu.degree} <span className="edu-gpa">({edu.gpa})</span>
                                        </h3>
                                        <h4 className="edu-institution">{edu.institution}</h4>
                                        <div className="edu-meta">
                                            <div className="meta-item"><Calendar size={14} /> {edu.period}</div>
                                            <div className="meta-item"><MapPin size={14} /> {edu.location}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="edu-section animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                            <span>Certification</span>
                        </h2>

                        <div className="cert-cards">
                            {certifications.map((cert, index) => (
                                <div key={index} className="cert-card glass-panel">
                                    <div className="edu-icon-container" style={{ background: 'rgba(139, 92, 246, 0.1)' }}>
                                        <Award size={28} style={{ color: 'var(--accent-secondary)' }} />
                                    </div>
                                    <div className="edu-content">
                                        <h3 className="edu-degree">{cert.name}</h3>
                                        <h4 className="edu-institution">{cert.issuer}</h4>
                                        <div className="edu-meta">
                                            <div className="meta-item"><Calendar size={14} /> {cert.date}</div>
                                            <div className="meta-item"><MapPin size={14} /> {cert.location}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Education;
