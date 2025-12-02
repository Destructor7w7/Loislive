import FadeIn from './FadeIn';
import './SolutionsSection.css';
import { BsGear, BsFileText, BsBarChart, BsGearWideConnected, BsBox, BsPeople, BsCode, BsLaptop } from 'react-icons/bs';

const SolutionsSection = () => {
    const services = [
        { icon: BsGear, name: 'Mantenimiento y soporte técnico' },
        { icon: BsFileText, name: 'Automatización de cotizaciones' },
        { icon: BsBarChart, name: 'Monitoreo y análisis de sitios digitales' },
        { icon: BsGearWideConnected, name: 'Automatización de procesos' },
        { icon: BsBox, name: 'Sistema de gestión de aprendizajes (LMS)' },
        { icon: BsPeople, name: 'Sistema de Gestión del Cliente (CRM)' },
        { icon: BsLaptop, name: 'Implementación de correos corporativos' },
        { icon: BsCode, name: 'Software Personalizado' }
    ];

    const handleServiceClick = (serviceName) => {
        const message = `Hola, necesito un servicio de ${serviceName}`;
        const whatsappUrl = `https://wa.me/573170557573?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section className="solutions-grid-section">
            <FadeIn>
                <div className="solutions-grid-header">
                    <h2 className="solutions-grid-title">
                        Soluciones que <span style={{ color: '#4a90e2' }}>Impulsa tu Negocio</span>
                    </h2>
                    <p className="solutions-grid-subtitle">Todo lo que tu empresa necesita en un solo lugar</p>
                </div>
            </FadeIn>

            <div className="solutions-grid">
                {services.map((service, index) => {
                    const Icon = service.icon;
                    return (
                        <div
                            key={index}
                            className="solution-item"
                            onClick={() => handleServiceClick(service.name)}
                        >
                            <Icon className="solution-icon" />
                            <h3>{service.name}</h3>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default SolutionsSection;
