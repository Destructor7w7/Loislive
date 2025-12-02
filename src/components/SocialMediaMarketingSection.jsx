import './SocialMediaMarketingSection.css';

const SocialMediaMarketingSection = () => {
    return (
        <section className="social-media-marketing-section">
            <div className="social-media-marketing-container">
                <div className="social-media-marketing-content">
                    <h2 className="social-media-marketing-title">
                        Marketing en <span className="social-media-highlight">redes sociales</span>
                    </h2>
                    <ul className="social-media-benefits-list">
                        <li>Creación y gestión de cuentas en Instagram, Facebook, TikTok, LinkedIn, etc.</li>
                        <li>Planificación de contenido mensual (calendario estratégico).</li>
                        <li>Diseño de piezas gráficas y textos persuasivos.</li>
                        <li>Publicación, interacción y moderación de comunidades.</li>
                        <li>Crecimiento orgánico y engagement real.</li>
                    </ul>
                    <a
                        href="https://wa.me/573170557573?text=Hola,%20necesito%20ayuda%20con%20marketing%20en%20redes%20sociales"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="social-media-cta"
                    >
                        Contáctanos
                    </a>
                </div>
                <div className="social-media-marketing-image">
                    <img
                        src="/Marketing digital.png"
                        alt="Marketing en redes sociales"
                    />
                </div>
            </div>
        </section>
    );
};

export default SocialMediaMarketingSection;
