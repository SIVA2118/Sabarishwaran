import { motion } from 'framer-motion';
import './About.css';

const About = () => {
    const handleDownloadResume = () => {
        const resumeLink = document.createElement('a');
        resumeLink.href = '/assets/resume/D_Sabarishwaran_Resume.pdf';
        resumeLink.download = 'D_Sabarishwaran_Resume.pdf';
        document.body.appendChild(resumeLink);
        resumeLink.click();
        document.body.removeChild(resumeLink);
    };

    return (
        <section id="about" className="about">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="about-image"
                >
                    <img src="/assets/img/testimonials/sabari.jpeg" alt="Profile" />
                    <div className="experience-badge">
                        <h3>1+</h3>
                        <p>Years Experience</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="about-content"
                >
                    <h2 className="section-title">About Me</h2>
                    <p className="description">
                        Pursuing a career in electrical engineering, I am a self-motivated individual with the ability to find creative solutions to engineering challenges. I am a passionate <span className="highlight">Electrical Engineer</span> and <span className="highlight">Web Developer</span> based in Tiruppur.
                        I bridge the gap between hardware and software, creating efficient systems and beautiful digital experiences.
                    </p>

                    <div className="info-grid">
                        <div className="info-item">
                            <strong>Degree:</strong> B.E. Electrical & Electronics Engineering
                        </div>
                        <div className="info-item">
                            <strong>Diploma:</strong> Diploma in EEE
                        </div>
                        <div className="info-item">
                            <strong>Email:</strong> d.sabarishwaran@gmail.com
                        </div>
                        <div className="info-item">
                            <strong>Phone:</strong> +91 9944807578
                        </div>
                        <div className="info-item">
                            <strong>Location:</strong> Tiruppur, Tamil Nadu, India
                        </div>
                        <div className="info-item">
                            <strong>Current Role:</strong> Web Developer & Electrical Designer
                        </div>
                    </div>

                    <div className="skills-section">
                        <h3>Key Skills</h3>
                        <div className="skills-list">
                            <span className="skill-badge">Autocad Electrical</span>
                            <span className="skill-badge">Problem Solving</span>
                            <span className="skill-badge">UI Design</span>
                            <span className="skill-badge">Time Management</span>
                            <span className="skill-badge">Wordpress</span>
                        </div>
                    </div>

                    <div className="button-group">
                        <a href="#contact" className="btn-primary">Get In Touch</a>
                        <button onClick={handleDownloadResume} className="btn-download">
                            📥 Download Resume
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
