import { useState } from 'react';
import './ThumbnailGallery.css';

const ThumbnailGallery = ({ title, subtitle, thumbnails }) => {
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = ['all', ...new Set(thumbnails.map(item => item.category))];

    const filteredThumbnails = selectedCategory === 'all'
        ? thumbnails
        : thumbnails.filter(item => item.category === selectedCategory);

    return (
        <section className="thumbnail-gallery-section">
            <div className="thumbnail-gallery-container">
                <div className="thumbnail-gallery-header">
                    <h2 className="thumbnail-gallery-title">{title}</h2>
                    <p className="thumbnail-gallery-subtitle">{subtitle}</p>
                </div>

                {/* Filter Buttons */}
                <div className="thumbnail-filter-buttons">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`thumbnail-filter-btn ${selectedCategory === category ? 'active' : ''}`}
                        >
                            {category === 'all' ? 'Todos' : category}
                        </button>
                    ))}
                </div>

                {/* Thumbnails Grid */}
                <div className="thumbnail-grid">
                    {filteredThumbnails.map((item, index) => (
                        <div key={index} className="thumbnail-item">
                            <div className="thumbnail-image-wrapper">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="thumbnail-image"
                                />
                                <div className="thumbnail-overlay">
                                    <h3 className="thumbnail-title">{item.title}</h3>
                                    <p className="thumbnail-category">{item.category}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ThumbnailGallery;
