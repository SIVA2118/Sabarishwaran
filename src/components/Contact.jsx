import { motion } from 'framer-motion';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <h2 className="section-title text-center">Contact Me</h2>

                <div className="contact-wrapper">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="contact-info"
                    >
                        <div className="info-box">
                            <div className="icon"><FaMapMarkerAlt /></div>
                            <div>
                                <h3>Address</h3>
                                <p>Rakkiyapalayam Pirivu, Tiruppur</p>
                            </div>
                        </div>

                        <div className="info-box">
                            <div className="icon"><FaPhone /></div>
                            <div>
                                <h3>Call Me</h3>
                                <p>+91 9944807578</p>
                            </div>
                        </div>

                        <div className="info-box">
                            <div className="icon"><FaEnvelope /></div>
                            <div>
                                <h3>Email Us</h3>
                                <p>d.sabarishwaran@gmail.com</p>
                            </div>
                        </div>

                        <div className="map-container">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15632.92188947824!2d77.3775901!3d11.1023974!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba907005e3b9989%3A0xd0e7b7b1f19fdb23!2sRakkiyapalayam%20Piriyu!5e0!3m2!1sen!2sin!4v1700000000000"
                                allowFullScreen=""
                                loading="lazy"
                                title="Location"
                            ></iframe>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="contact-form"
                    >
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.target);
                            const name = formData.get('name');
                            const email = formData.get('email');
                            const subject = formData.get('subject');
                            const message = formData.get('message');

                            const mailtoLink = `https://mail.google.com/mail/?view=cm&fs=1&to=d.sabarishwaran@gmail.com&su=${encodeURIComponent(subject)}&body=Name: ${encodeURIComponent(name)}%0D%0AEmail: ${encodeURIComponent(email)}%0D%0A%0D%0A${encodeURIComponent(message)}`;

                            window.open(mailtoLink, '_blank');
                        }}>
                            <div className="form-group">
                                <input name="name" type="text" placeholder="Your Name" required />
                            </div>
                            <div className="form-group">
                                <input name="email" type="email" placeholder="Your Email" required />
                            </div>
                            <div className="form-group">
                                <input name="subject" type="text" placeholder="Subject" required />
                            </div>
                            <div className="form-group">
                                <textarea name="message" rows="5" placeholder="Message" required></textarea>
                            </div>
                            <button type="submit" className="btn-submit">Send Message</button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
