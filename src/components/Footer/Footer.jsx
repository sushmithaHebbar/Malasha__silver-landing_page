import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer id="contact" className="footer-section">
            <div className="footer-container">
                <div className="footer-brand">
                    <h2 className="footer-title">MAHALASA</h2>
                    <p className="footer-subtitle">Silver Shoppy Pvt. Ltd.</p>
                    <p className="footer-description">
                        Exquisite silver articles, bespoke jewelry, and personalized customization services.
                    </p>
                </div>

                <div className="footer-links-container">
                    <div className="footer-links-group">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#Categories">Categories</a></li>
                            <li><a href="#">Live Rates</a></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Mahalasa Silver Shoppy Pvt. Ltd. All rights reserved.</p>
            </div>
            <div className="footer-social">
                <a href="#" className="footer-social-link">
                    <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="footer-social-link">
                    <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="footer-social-link">
                    <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="footer-social-link">
                    <i className="fab fa-linkedin-in"></i>
                </a>
            </div>
            <div className="footer-bottom text-center">
                Design and Developed by <a href="https://www.brandandbrandz.com">BrandandBrandz</a>
            </div>
        </footer>
    );
};

export default Footer;
