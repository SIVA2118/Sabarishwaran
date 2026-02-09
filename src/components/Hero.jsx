import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { particlesConfig } from './particlesConfig';
import './Hero.css';

const Hero = () => {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    return (
        <section id="hero" className="hero">
            {init && (
                <Particles
                    id="tsparticles"
                    options={particlesConfig}
                    className="particles-background"
                />
            )}

            <div className="hero-content">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    Sabarishwaran D
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="typing-container"
                >
                    <span>I'm </span>
                    <TypeAnimation
                        sequence={[
                            'an Electrical Engineer',
                            2000,
                            'a Web Developer',
                            2000,
                            'AutoCAD Electrical Designer',
                            2000,
                        ]}
                        wrapper="span"
                        speed={50}
                        className="highlighted-text"
                        repeat={Infinity}
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="social-links-hero"
                >
                    {/* Add social links here if needed, or keep them in Navbar/Footer */}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
