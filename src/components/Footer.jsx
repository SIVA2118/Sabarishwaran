import { FaGithub, FaLinkedin, FaInstagram, FaWhatsapp, FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo">DS<span>.</span></div>
                    <div className="footer-links">
                        <a href="#hero">Home</a>
                        <a href="#about">About</a>
                        <a href="#skills">Skills</a>
                        <a href="#projects">Projects</a>
                        <a href="#contact">Contact</a>
                    </div>
                    <div className="footer-socials">
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin /></a>
                        <a href="https://github.com" target="_blank" rel="noreferrer"><FaGithub /></a>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer"><FaInstagram /></a>
                        <a href="https://wa.me/919944807578" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} D. Sabarishwaran. All Rights Reserved.</p>
                    <p className="credit">Designed with <FaHeart className="heart-icon" /> by Sabari</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
