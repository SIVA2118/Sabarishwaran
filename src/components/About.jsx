import { motion } from 'framer-motion';
import './About.css';

const About = () => {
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
                        I am a passionate <span className="highlight">Electrical Engineer</span> and <span className="highlight">Web Developer</span> based in Tiruppur.
                        I bridge the gap between hardware and software, creating efficient systems and beautiful digital experiences.
                    </p>

                    <div className="info-grid">
                        <div className="info-item">
                            <strong>Degree:</strong> B.E. EEE
                        </div>
                        <div className="info-item">
                            <strong>Email:</strong> d.sabarishwaran@gmail.com
                        </div>
                        <div className="info-item">
                            <strong>Phone:</strong> +91 9944807578
                        </div>
                        <div className="info-item">
                            <strong>City:</strong> Tiruppur, India
                        </div>
                    </div>

                    <a href="#contact" className="btn-primary">Get In Touch</a>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
