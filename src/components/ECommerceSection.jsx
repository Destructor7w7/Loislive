import './ECommerceSection.css';

const ECommerceSection = () => {
    return (
        <section className="ecommerce-section">
            <div className="ecommerce-content">
                <h2 className="ecommerce-title">
                    <span className="ecommerce-highlight">E-Commerce</span> Inteligente
                </h2>
                <p className="ecommerce-description">
                    Impulsa tus ventas en línea con una tienda optimizada, rápida y diseñada
                    para convertir visitantes en clientes fieles. Integración total con métodos de
                    pago, logística y automatizaciones.
                </p>
                <a
                    href="https://www.nova-market.com.co/home"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ecommerce-cta"
                >
                    Ver Novamarket
                </a>
            </div>
        </section>
    );
};

export default ECommerceSection;
