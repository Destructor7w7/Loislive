import { useLocation } from 'react-router-dom';

const Contact = () => {
    const location = useLocation();
    const phoneNumber = "573170557573";

    let message = "Hola me gustaria hacer un servicio Loislive"; // Default for Home

    if (location.pathname === '/marketing') {
        message = "Hola me gustaria hacer un servicio marketing";
    } else if (location.pathname === '/nosotros') {
        message = "quiero saber mas de ustedes";
    } else if (location.pathname === '/desarrollos') {
        message = "Hola me gustaria hacer un servicio desarrollo";
    } else if (location.pathname === '/diseno-digital') {
        message = "Hola me gustaria hacer un servicio diseño";
    }

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="contact-btn">
            CONTÁCTANOS
        </a>
    );
};

export default Contact;
