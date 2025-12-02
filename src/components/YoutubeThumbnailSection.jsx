import { useState } from 'react';
import './YoutubeThumbnailSection.css';

const YoutubeThumbnailSection = () => {
    const [showPopup, setShowPopup] = useState(false);
    const [clickCount, setClickCount] = useState(1243);

    const handleThumbnailClick = () => {
        // Increment count randomly between 1 and 5 to simulate live clicks
        const newClicks = Math.floor(Math.random() * 5) + 1;
        setClickCount(prev => prev + newClicks);
        setShowPopup(true);
    };

    const closePopup = () => {
        setShowPopup(false);
    };

    return (
        <section className="youtube-thumbnail-section">
            <div className="youtube-thumbnail-container">
                <div className="youtube-thumbnail-header">
                    <h2 className="youtube-thumbnail-title">
                        Miniaturas de YouTube que <span className="youtube-highlight">Capturan Clics</span>
                    </h2>
                    <p className="youtube-thumbnail-subtitle">
                        Diseños llamativos y profesionales que aumentan el CTR de tus videos
                    </p>
                </div>

                <div className="youtube-thumbnail-grid">
                    {/* Example thumbnails */}
                    <div className="youtube-thumbnail-item" onClick={handleThumbnailClick}>
                        <div className="youtube-thumbnail-preview">
                            <img src="/youtube-thumb-1.jpg" alt="YouTube thumbnail example 1" />
                            <div className="youtube-play-overlay">
                                <svg viewBox="0 0 24 24" className="youtube-play-icon">
                                    <path d="M8 5v14l11-7z" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="youtube-thumbnail-item" onClick={handleThumbnailClick}>
                        <div className="youtube-thumbnail-preview">
                            <img src="/youtube-thumb-2.jpg" alt="YouTube thumbnail example 2" />
                            <div className="youtube-play-overlay">
                                <svg viewBox="0 0 24 24" className="youtube-play-icon">
                                    <path d="M8 5v14l11-7z" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="youtube-thumbnail-item" onClick={handleThumbnailClick}>
                        <div className="youtube-thumbnail-preview">
                            <img src="/youtube-thumb-3.jpg" alt="YouTube thumbnail example 3" />
                            <div className="youtube-play-overlay">
                                <svg viewBox="0 0 24 24" className="youtube-play-icon">
                                    <path d="M8 5v14l11-7z" fill="currentColor" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="youtube-thumbnail-cta-wrapper">
                    <a
                        href="https://wa.me/573170557573?text=Necesito%20una%20miniatura"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="youtube-thumbnail-cta"
                    >
                        Mejora tus Miniaturas
                    </a>
                </div>
            </div>

            {/* Popup Modal */}
            {showPopup && (
                <div className="youtube-popup-overlay" onClick={closePopup}>
                    <div className="youtube-popup-content" onClick={(e) => e.stopPropagation()}>
                        <button className="youtube-popup-close" onClick={closePopup}>&times;</button>
                        <div className="youtube-popup-icon">
                            🚀
                        </div>
                        <h3 className="youtube-popup-title">
                            ¿Ves la efectividad de nuestras miniaturas?
                        </h3>
                        <div className="youtube-popup-counter-wrapper">
                            <span className="youtube-popup-counter">
                                {clickCount.toLocaleString()}
                            </span>
                            <span className="youtube-popup-label">Personas han hecho clic aquí</span>
                        </div>
                        <p className="youtube-popup-text">
                            ¡Imagina este impacto en tu canal!
                        </p>
                        <a
                            href="https://wa.me/573170557573?text=Quisiera%20hacer%20miniaturas%20y%20mi%20idea%20es..."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="youtube-popup-btn"
                            onClick={closePopup}
                        >
                            Quiero estos resultados
                        </a>
                    </div>
                </div>
            )}
        </section>
    );
};

export default YoutubeThumbnailSection;
