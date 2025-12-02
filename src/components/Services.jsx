import { Link } from 'react-router-dom';
import './Services.css';

const Services = () => {
    const services = [
        {
            image: '/DIGITALIZAMOS TU EMPRESA EMPRENDIMIENTO.webp',
            text: 'DIGITALIZAMOS TU EMPRESA/ EMPRENDIMIENTO',
            link: '/diseno-digital'
        },
        {
            image: '/AUTOMATIZACIONES PARA TU EMPRESA.webp',
            text: 'AUTOMATIZACIONES PARA TU EMPRESA',
            link: '/desarrollos'
        },
        {
            image: '/DISEÑO-BRANDING.webp',
            text: 'DISEÑO / BRANDING',
            link: '/diseno-digital'
        },
        {
            image: '/MARKETING-DIGITAL.webp',
            text: 'MARKETING DIGITAL',
            link: '/marketing'
        }
    ];

    return (
        <section className="services-section">
            <div className="services-container">
                <h2 className="services-title">NUESTROS SERVICIOS</h2>
                <div className="services-grid">
                    {services.map((service, index) => (
                        <Link
                            key={index}
                            to={service.link}
                            className="service-item"
                        >
                            <img
                                src={service.image}
                                alt={service.text}
                                className="service-image"
                            />
                            <p className="service-text">{service.text}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
