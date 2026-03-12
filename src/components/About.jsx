import { Terminal, Database, Layout, Code } from 'lucide-react';
import './About.css';

const About = () => {
    const skillCategories = [
        {
            title: 'Programming Languages',
            icon: <Code size={24} />,
            skills: ['JavaScript', 'HTML/CSS', 'React', 'Node.js', 'Express', 'PYTHON', 'R', 'SQL', 'Advance SQL']
        },
        {
            title: 'Application Software',
            icon: <Terminal size={24} />,
            skills: ['PyCharm', 'VS code', 'SQL Server Management Studio (SSMS)', 'Tableau', 'Microsoft Power BI', 'Big Query', 'R studio', 'MS Excel (Pivot tables, Lookups, Macros, Power Query)']
        },
        {
            title: 'Database Knowledge',
            icon: <Database size={24} />,
            skills: ['Oracle', 'SQL Server', 'MongoDB', 'MySQL', 'PostgreSQL']
        },
        {
            title: 'Miscellaneous',
            icon: <Layout size={24} />,
            skills: ['SAP SD module', 'Data Visualization', 'Diagnostic Analysis', 'Predictive Analysis', 'Descriptive Analysis', 'Data Cleanup', 'Transformation']
        }
    ];

    return (
        <section id="about" className="about">
            <div className="container">
                <h2 className="section-title">
                    <span>About Me</span>
                </h2>

                <div className="about-grid">
                    <div className="about-content animate-fade-in">
                        <h3 className="about-subtitle">Professional Summary</h3>
                        <div className="about-text glass-panel">
                            <ul>
                                <li><strong>Over 3 years</strong> of experience spanning Technical Data Analysis and Full-Stack Software Development.</li>
                                <li>Data Analyst by education, <strong>Software Craftsman by trade</strong>. I specialize in building scalable web applications, designing RESTful APIs, and architecting data-driven solutions.</li>
                                <li>Experience in product analytics, <strong>system architecture</strong>, industry research, and <strong>database management</strong> to increase productivity and reduce costs.</li>
                                <li>Possess great analytical skills, excellent <strong>multitasking skills</strong>, strong attention to detail, and significant ability to work in an agile team.</li>
                                <li>Dedicated team member and collaborator with experience working in diverse teams to meet complex and varying functional requirements, with impeccable problem-solving abilities.</li>
                            </ul>
                        </div>
                    </div>

                    <div className="skills-container animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <h3 className="about-subtitle">Technical Skills</h3>
                        <div className="skills-grid">
                            {skillCategories.map((category, index) => (
                                <div key={index} className="skill-card glass-panel">
                                    <div className="skill-header">
                                        <div className="skill-icon">{category.icon}</div>
                                        <h4>{category.title}</h4>
                                    </div>
                                    <div className="skill-tags">
                                        {category.skills.map((skill, i) => (
                                            <span key={i} className="skill-tag">{skill}</span>
                                        ))}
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

export default About;
