import './FloatingWhatsApp.css';
import { BsWhatsapp } from 'react-icons/bs';

const FloatingWhatsApp = ({ phoneNumber = "573170557573" }) => {
    const whatsappUrl = `https://wa.me/${phoneNumber}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-whatsapp"
            aria-label="Contactar por WhatsApp"
        >
            <BsWhatsapp />
        </a>
    );
};

export default FloatingWhatsApp;
