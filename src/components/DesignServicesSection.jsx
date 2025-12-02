import FadeIn from './FadeIn';
import './DesignServicesSection.css';
import { BsFolder, BsCalendarEvent, BsPencil, BsPeople, BsImage, BsCameraVideo, BsFileText } from 'react-icons/bs';
import { MdPets } from 'react-icons/md';

const DesignServicesSection = () => {
    const services = [
        { icon: BsFolder, name: 'Diseño Editorial y Catálogos' },
        { icon: BsCalendarEvent, name: 'Merch Corporativo' },
        { icon: BsPencil, name: 'Ilustraciones personalizadas' },
        { icon: BsPeople, name: 'Animación 2D' },
        { icon: BsImage, name: 'Fotomontaje' },
        { icon: BsCameraVideo, name: 'Edición de video' },
        { icon: BsFileText, name: 'Material POP' },
        { icon: MdPets, name: 'Mascota corporativa' }
    ];

    const handleServiceClick = (serviceName) => {
        const message = `Hola, necesito un servicio de ${serviceName}`;
        const whatsappUrl = `https://wa.me/573170557573?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section className="design-services-section">
            <FadeIn>
                <div className="design-services-header">
                    <h2 className="design-services-title">
                        Diseño que <span style={{ color: '#4a90e2' }}>Impulsa tu Negocio</span>
                    </h2>
                    <p className="design-services-subtitle">Todo lo que tu empresa necesita en un solo lugar</p>
                </div>
            </FadeIn>

            <div className="design-services-grid">
                {services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                        <div
                            key={index}
                            className="design-service-item"
                            onClick={() => handleServiceClick(service.name)}
                        >
                            <Icon className="design-service-icon" />
                            <h3>{service.name}</h3>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default DesignServicesSection;
