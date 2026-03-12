import { Calendar, MapPin, Code, Github } from 'lucide-react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'Fenil.Codes site',
            subtitle: 'Portfolio site',
            location: 'Surat, India',
            period: 'Feb 2026 - Mar 2026',
            github: 'https://github.com/Fenil98/Fenil.codes',
            points: [
                'Built a responsive, high-performance personal portfolio and dynamic resume generator using React 19 and Vite. Engineered a custom design system entirely from scratch using Vanilla CSS, implementing modern design trends like glassmorphism and custom animations. Ensured code quality and consistency using ESLint.'
            ]
        },
        {
            title: 'Point Of Sale System',
            subtitle: 'POS system for Manufacturing firm',
            location: 'Surat, India',
            period: 'Feb 2026 - Mar 2026',
            github: 'https://github.com/Fenil98/pos-app',
            points: [
                'Developed a robust desktop Point-of-Sale (POS) application using Electron and React, ensuring cross-platform compatibility and native OS integrations.',
                'Engineered a local relational database using SQLite3 to manage real-time inventory, sales transactions, and customer records securely on the client machine.'
            ]
        },
        {
            title: 'WHO Mortality Rate',
            subtitle: 'Healthcare Analytics, St. Clair College',
            location: 'Windsor, Canada',
            period: 'Jan 2022 - April 2022',
            github: 'https://github.com/Fenil98/WHO-Mortality-Rate',
            points: [
                'Excel, SQL Server to manage Multiple different databases',
                'Python to Cleaning, EDA for all the databases',
                'Markdown Jupyter Notebook to maintain Changelog',
                'Tableau for Analysis and provided different informative dashboards with more than five extra graphs.'
            ]
        },
        {
            title: 'Global Warming Analysis',
            subtitle: 'Analytics tools',
            location: 'Windsor, Canada',
            period: 'Sep 2021 - Dec 2021',
            github: 'https://github.com/Fenil98/Global-warming-Analysis-Project',
            points: [
                'Excel and SQL Server to Data storage and extraction for four databases',
                'Python - Cleaning, EDA for all the databases',
                'Markdown Jupyter Notebook to maintain Changelog.',
                'Tableau for analysis and a live, interactive dashboard'
            ]
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="section-title">
                    <span>Projects</span>
                </h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div key={index} className="project-card glass-panel animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="project-header">
                                <div className="project-icon-wrapper">
                                    <Code size={24} className="project-icon" />
                                </div>
                                <div className="project-title-group">
                                    <h3 className="project-title">{project.title}</h3>
                                    <h4 className="project-subtitle text-gradient">{project.subtitle}</h4>
                                </div>
                                {project.github && (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-github-link" aria-label="View Source on GitHub">
                                        <Github size={20} />
                                    </a>
                                )}
                            </div>
                            
                            <div className="project-meta">
                                <div className="meta-item">
                                    <Calendar size={16} />
                                    <span>{project.period}</span>
                                </div>
                                <div className="meta-item">
                                    <MapPin size={16} />
                                    <span>{project.location}</span>
                                </div>
                            </div>

                            <ul className="project-points">
                                {project.points.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
