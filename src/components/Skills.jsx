import { motion } from 'framer-motion';
import { FaReact, FaJs, FaHtml5, FaCss3Alt, FaNodeJs, FaWordpress, FaBolt } from 'react-icons/fa';
import { SiAutocad } from 'react-icons/si';
import './Skills.css';

const Skills = () => {
    const skills = [
        { name: 'Electrical Design', icon: <FaBolt />, level: 90 },
        { name: 'AutoCAD', icon: <SiAutocad />, level: 85 },
        { name: 'React JS', icon: <FaReact />, level: 80 },
        { name: 'JavaScript', icon: <FaJs />, level: 75 },
        { name: 'HTML5', icon: <FaHtml5 />, level: 95 },
        { name: 'CSS3', icon: <FaCss3Alt />, level: 90 },
        { name: 'WordPress', icon: <FaWordpress />, level: 80 },
        { name: 'Node.js', icon: <FaNodeJs />, level: 60 },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
        },
    };

    return (
        <section id="skills" className="skills">
            <div className="container">
                <h2 className="section-title text-center">My Skills</h2>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="skills-grid"
                >
                    {skills.map((skill, index) => (
                        <motion.div key={index} variants={itemVariants} className="skill-card">
                            <div className="icon-wrapper">{skill.icon}</div>
                            <h3>{skill.name}</h3>
                            <div className="progress-bar">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${skill.level}%` }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    className="progress-fill"
                                ></motion.div>
                            </div>
                            <span className="percentage">{skill.level}%</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
