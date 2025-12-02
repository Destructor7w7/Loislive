import FadeIn from './FadeIn';
import './MarketingServicesSection.css';
import { BsLightbulb, BsMegaphone, BsGraphUp, BsFileText, BsClock, BsChatDots, BsLink, BsPerson } from 'react-icons/bs';

const MarketingServicesSection = () => {
    const services = [
        { icon: BsLightbulb, name: 'Diseño de Landing Pages' },
        { icon: BsMegaphone, name: 'Diseño de Landing Pages' },
        { icon: BsGraphUp, name: 'Pauta Publicitaria' },
        { icon: BsFileText, name: 'Plantillas para redes sociales' },
        { icon: BsClock, name: 'Sitios para comercios' },
        { icon: BsChatDots, name: 'Chatbots' },
        { icon: BsLink, name: 'Integraciones' },
        { icon: BsPerson, name: 'Redacción de biografías' }
    ];

    const handleServiceClick = (serviceName) => {
        const message = `Hola, necesito un servicio de ${serviceName}`;
        const whatsappUrl = `https://wa.me/573170557573?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section className="marketing-grid-section">
            <FadeIn>
                <div className="marketing-grid-header">
                    <h2 className="marketing-grid-title">
                        Marketing que <span style={{ color: '#4a90e2' }}>Impulsa tu Negocio</span>
                    </h2>
                    <p className="marketing-grid-subtitle">Todo lo que tu empresa necesita en un solo lugar</p>
                </div>
            </FadeIn>

            <div className="marketing-grid">
                {services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                        <div
                            key={index}
                            className="marketing-item"
                            onClick={() => handleServiceClick(service.name)}
                        >
                            <Icon className="marketing-icon" />
                            <h3>{service.name}</h3>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default MarketingServicesSection;
