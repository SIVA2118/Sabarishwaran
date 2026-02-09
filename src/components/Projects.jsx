import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'Tesla Coil',
            category: 'Electrical',
            image: '/assets/img/portfolio/portfolio-1.jpg', // Placeholder path, check assets
            description: 'Wireless power transmission to CFL lamp saving energy for industrial field.',
            tech: ['Coil Design', 'High Voltage', 'Resonance'],
        },
        {
            title: 'IOT Farming Robot',
            category: 'IoT & Robotics',
            image: '/assets/img/portfolio/portfolio-2.jpg',
            description: 'IOT monitoring system for soil moisture, temperature, and crop health analysis.',
            tech: ['Arduino', 'Sensors', 'IoT'],
        },
        {
            title: 'Lightning Arrester',
            category: 'Safety',
            image: '/assets/img/portfolio/portfolio-3.jpg',
            description: 'Building protection system from lightning damage with proper earthing setup.',
            tech: ['Earthing', 'Safety Standards'],
        },
        // Add more if needed
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <h2 className="section-title text-center">My Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="project-card"
                        >
                            <div className="project-image">
                                {/* Fallback image if source missing */}
                                <div className="img-placeholder" style={{ background: `linear-gradient(45deg, #1a1a1a, #2a2a2a)` }}>
                                    <span>{project.category}</span>
                                </div>
                                {/* <img src={project.image} alt={project.title} /> */}
                            </div>
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <span className="category">{project.category}</span>
                                <p>{project.description}</p>
                                <div className="tags">
                                    {project.tech.map((tag, i) => (
                                        <span key={i} className="tag">{tag}</span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    <a href="#" className="icon-btn" onClick={(e) => e.preventDefault()} title="View Code">
                                        <FaGithub />
                                    </a>
                                    <a href="#" className="icon-btn" onClick={(e) => e.preventDefault()} title="Live Demo">
                                        <FaExternalLinkAlt />
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
