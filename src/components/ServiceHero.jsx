import './ServiceHero.css';

const ServiceHero = ({ title }) => {
    return (
        <section className="service-hero">
            <div className="service-hero-content">
                <h1 className="service-hero-title">{title}</h1>
                <p className="service-hero-subtitle">De tus ideas nacen nuestras soluciones.</p>
            </div>
        </section>
    );
};

export default ServiceHero;
