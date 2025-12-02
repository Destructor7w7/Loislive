import { useState, useEffect, useRef } from 'react';
import './ContactUs.css';
import FadeIn from './FadeIn';
import Contact from './Contact'; // Import the Contact component for dynamic button

const ContactUs = () => {
    const [rotation, setRotation] = useState(0);
    const imageRef = useRef(null);

    useEffect(() => {
        const handleMouseMove = (event) => {
            if (!imageRef.current) return;

            const rect = imageRef.current.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;

            const dx = event.clientX - cx;
            const dy = event.clientY - cy;

            // Calculate angle in degrees
            // atan2 returns angle in radians from -PI to PI
            // We convert to degrees
            let angle = Math.atan2(dy, dx) * (180 / Math.PI);

            // Adjust angle so the "right" side of the image follows the mouse
            // If the image's "front" is facing right (0 degrees), this should be correct.
            // If it needs offset, we can add it here.

            setRotation(angle);
        };

        window.addEventListener('mousemove', handleMouseMove);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <section className="contact-us-section" id="contacto">
            <FadeIn>
                <div className="contact-us-container">
                    <div className="contact-image-wrapper">
                        {/* Placeholder image, replace with actual character image */}
                        <img
                            ref={imageRef}
                            src="/Icono Loislive.webp"
                            alt="Loislive Character"
                            className="contact-character-img"
                            style={{ transform: `rotate(${rotation}deg)`, transition: 'transform 0.1s ease-out' }}
                        />
                    </div>

                    <div className="contact-content">
                        <h2 className="contact-title">CONTACTANOS</h2>

                        <div className="contact-description">
                            <p className="highlight-text">¿QUIERES LLEVAR TU NEGOCIO AL SIGUIENTE NIVEL?</p>
                            <p className="body-text">
                                ESCRÍBENOS. TE GUIAMOS PASO A PASO PARA MEJORAR TUS PROCESOS,
                                VENDER MÁS Y AUTOMATIZAR LO QUE HOY TE QUITA TIEMPO.
                                ESTAMOS LISTOS PARA AYUDARTE.
                            </p>
                        </div>

                        <Contact />
                    </div>
                </div>
            </FadeIn>
        </section>
    );
};

export default ContactUs;
