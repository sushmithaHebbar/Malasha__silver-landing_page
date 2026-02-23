import React from 'react';
import { CheckCircle, ShieldCheck, Tag } from 'lucide-react';
import './AboutUs.css';
import aboutMainImg from '../../assets/categories/god.png';
import aboutSubImg from '../../assets/categories/silvercoin.png';

const AboutUs = () => {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                {/* Left Side: Images & Badges */}
                <div className="about-left-images">
                    <div className="about-image-bg-shape"></div>
                    <div className="about-image-dots"></div>
                    <div className="about-image-main-wrapper">
                        <img src={aboutMainImg} alt="Silver Workshop" className="about-image-main" />
                    </div>
                    <div className="about-image-sub-wrapper">
                        <img src={aboutSubImg} alt="Silver Details" className="about-image-sub" />
                    </div>
                    <div className="about-experience-badge">
                        <span className="exp-years">25+</span>
                        <span className="exp-text">Years Of<br />Experience</span>
                    </div>
                </div>

                {/* Right Side: Content */}
                <div className="about-right-content">
                    <div className="about-subtitle-badge">
                        <CheckCircle className="badge-icon" size={16} />
                        <span className="badge-text">ABOUT US</span>
                    </div>
                    <h2 className="about-title">
                        We Provide Quality <br />
                        <span className="text-highlight">Silver Articles</span>
                    </h2>
                    <div className="about-content-text">
                        <p>
                            Welcome to Malasha Silver Shop, your premier destination for a wide array of exquisite silver articles, bespoke jewelry, and personalized customization services. Since our founding, we have been a beacon of elegance, specializing in high-purity silver masterpieces.
                        </p>
                    </div>

                    <div className="about-features-container">
                        <div className="about-feature-item">
                            <div className="feature-icon-wrapper">
                                <Tag className="feature-icon" size={24} />
                            </div>
                            <div className="feature-content">
                                <h4 className="feature-title">Our Affordable Price</h4>
                                <p className="feature-desc">We offer the best value for pure hallmarked silver jewelry and traditional articles without compromising on quality.</p>
                            </div>
                        </div>
                        <div className="about-feature-item">
                            <div className="feature-icon-wrapper">
                                <ShieldCheck className="feature-icon" size={24} />
                            </div>
                            <div className="feature-content">
                                <h4 className="feature-title">Trusted Craftsmanship</h4>
                                <p className="feature-desc">Expert artisans with decades of experience creating timeless and exquisite silver treasures for every occasion.</p>
                            </div>
                        </div>
                    </div>

                    <button className="about-discover-btn">
                        Discover More &rarr;
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;
