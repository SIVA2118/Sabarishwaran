import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaGithub, FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { title: 'Home', href: '#hero' },
        { title: 'About', href: '#about' },
        { title: 'Skills', href: '#skills' },
        { title: 'Projects', href: '#projects' },
        { title: 'Contact', href: '#contact' },
    ];

    const socialLinks = [
        { icon: <FaLinkedin />, href: 'https://linkedin.com' },
        { icon: <FaGithub />, href: 'https://github.com' },
        { icon: <FaInstagram />, href: 'https://instagram.com' },
        { icon: <FaWhatsapp />, href: 'https://wa.me/919944807578' },
    ];

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-container">
                <a href="#" className="logo">
                    Sabarishwaran
                </a>

                <div className="desktop-nav">
                    {navLinks.map((link) => (
                        <a key={link.title} href={link.href} className="nav-link">
                            {link.title}
                        </a>
                    ))}
                </div>

                <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            className="mobile-menu"
                        >
                            <div className="mobile-links">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.title}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.title}
                                    </a>
                                ))}
                            </div>
                            <div className="mobile-socials">
                                {socialLinks.map((social, index) => (
                                    <a key={index} href={social.href} target="_blank" rel="noreferrer">
                                        {social.icon}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
