import './DigitalCatalogSection.css';

const DigitalCatalogSection = () => {
    return (
        <section className="digital-catalog-section">
            <div className="digital-catalog-overlay">
                <div className="digital-catalog-content">
                    <h2 className="digital-catalog-title">
                        Catálogo <span className="catalog-highlight">Digital</span>
                    </h2>
                    <p className="digital-catalog-subtitle">
                        Presenta de manera única tus productos y administra tus pedidos.
                    </p>
                    <a
                        href="https://catalogo.loislive.tech/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="digital-catalog-cta"
                    >
                        Ver catálogo
                    </a>
                </div>
            </div>
        </section>
    );
};

export default DigitalCatalogSection;
