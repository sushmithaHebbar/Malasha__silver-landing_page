import React from 'react';
import './Categories.css';

import ringsImg from '../../assets/categories/riings.png';
import silverCoinImg from '../../assets/categories/silvercoin.png';
import godImg from '../../assets/categories/god.png';

const Categories = () => {
    const categories = [
        {
            id: 1,
            name: 'Silver Jewellery',
            image: ringsImg,
        },
        {
            id: 2,
            name: 'Coins & Bars',
            image: silverCoinImg,
        },
        {
            id: 3,
            name: 'Silver Jewellery',
            image: godImg,
        },
    ];

    return (
        <section id="Categories" className="categories-section">
            <div className="categories-header">
                <h2 className="section-title">Shop by Category</h2>
                <p className="section-subtitle">Explore our expertly curated collections.</p>
            </div>

            <div className="categories-grid">
                {categories.map((category) => (
                    <div key={category.id} className="category-card">
                        <img src={category.image} alt={category.name} className="category-image" />
                        <div className="category-overlay">
                            <h3 className="category-name">{category.name}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Categories;
