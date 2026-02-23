import React from 'react';
import { Palette, ThumbsUp, Award, ArrowRight } from 'lucide-react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
    const features = [
        {
            id: 1,
            icon: <Palette size={20} strokeWidth={1.5} />,
            title: "Unparalleled Craftsmanship",
            description: "We ensure that every piece we create reflects the highest standards of artistry and quality, each and every time.",
        },
        {
            id: 2,
            icon: <ThumbsUp size={20} strokeWidth={1.5} />,
            title: "Our Dedication",
            description: "We take your vision to heart, dedicating ourselves to bringing your unique ideas to life with unwavering commitment and passion.",
        },
        {
            id: 3,
            icon: <Award size={20} strokeWidth={1.5} />,
            title: "Tradition Meets Experience",
            description: "Experience the perfect blend of quality, tradition, and personalization where your preferences and traditions.",
        }
    ];

    return (
        <section id="WhyChooseUs" className="why-choose-us-section">
            <div className="why-choose-us-container">
                <div className="why-choose-us-header">
                    <p className="why-choose-us-badge">WHY CHOOSE US</p>
                    <h2 className="why-choose-us-title">
                        A Legacy of Brilliance, For Your<br />Every Occasion.
                    </h2>
                </div>

                <div className="features-grid">
                    {features.map((feature) => (
                        <div key={feature.id} className="feature-card">
                            <div className="feature-icon-wrapper">
                                {feature.icon}
                            </div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                            <button className="feature-link-btn" aria-label="Learn more">
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
