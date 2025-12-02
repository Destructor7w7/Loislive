import './ImageGallery.css';

const ImageGallery = ({ title, subtitle, images }) => {
    return (
        <section className="image-gallery-section">
            <div className="gallery-header">
                <h2 className="gallery-title">{title}</h2>
                <p className="gallery-subtitle">{subtitle}</p>
            </div>
            <div className="gallery-grid">
                {images.map((image, index) => (
                    <div key={index} className="gallery-item">
                        <img src={image.src} alt={image.alt || `Imagen ${index + 1}`} />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ImageGallery;
