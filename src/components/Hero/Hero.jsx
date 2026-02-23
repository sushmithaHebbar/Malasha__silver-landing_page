import React from 'react';
import './Hero.css';
import heroBgImg from '../../assets/hero-bg/silvertemplate_hero.png';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-background">
                <img
                    src={heroBgImg}
                    alt="Silver idol and decorative elements"
                    className="hero-image"
                />
                <div className="hero-overlay"></div>
            </div>

            <div className="hero-content">
                <p className="hero-badge">Certified &amp; Hallmarked</p>
                <h2 className="hero-title">
                    Pure Silver,<br />
                    Timeless Value.
                </h2>
                <p className="hero-description">
                    Shop a wide range of <span className="highlight-text">925 &amp; 999</span> hallmarked silver<br />
                    jewellery, pooja articles, and premium gifts at<br />
                    transparent market prices.
                </p>

                <div className="hero-buttons">
                    <button className="btn btn-primary">Shop Collection</button>
                    <button className="btn btn-secondary">Live Rates</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
