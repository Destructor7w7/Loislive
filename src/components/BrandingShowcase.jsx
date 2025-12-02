import './BrandingShowcase.css';

const BrandingShowcase = ({ title, subtitle, images }) => {
    return (
        <section className="branding-showcase-section">
            <div className="branding-showcase-container">
                <div className="branding-showcase-header">
                    <h2 className="branding-showcase-title">{title}</h2>
                    <p className="branding-showcase-subtitle">{subtitle}</p>
                </div>
                <div className="branding-showcase-grid">
                    {images.map((image, index) => (
                        <div key={index} className="branding-showcase-item">
                            <img
                                src={image.src}
                                alt={image.alt || `Design example ${index + 1}`}
                                className="branding-showcase-image"
                            />
                        </div>
                    ))}
                </div>

                <div className="branding-showcase-cta-wrapper">
                    <a
                        href="https://wa.me/573170557573?text=Hola,%20me%20interesa%20la%20asesor%C3%ADa%20de%20branding%20gratis"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="branding-showcase-cta"
                    >
                        Asesoría Branding Gratis
                    </a>
                </div>
            </div>
        </section>
    );
};

export default BrandingShowcase;
