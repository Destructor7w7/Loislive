import ServiceHero from '../components/ServiceHero';
import FadeIn from '../components/FadeIn';
import QuickContactForm from '../components/QuickContactForm';
import './AboutUs.css';
import { BsPencil, BsCodeSlash, BsMegaphone } from 'react-icons/bs';

const AboutUs = () => {
    return (
        <div className="about-us-page">
            <ServiceHero title="Sobre Nosotros" />

            <div className="about-us-intro">
                <p>Conoce Sobre nosotros</p>
            </div>

            {/* Who We Are Section */}
            <section className="who-we-are-section">
                <FadeIn>
                    <div className="who-we-are-container">
                        <div className="who-we-are-content">
                            <h2 className="section-title">¿Quienes somos?</h2>
                            <p className="section-description">
                                Somos un emprendimiento que ayuda a
                                emprendedores y empresas a crecer, ofreciendo
                                soluciones digitales prácticas, accesibles y
                                efectivas para impulsar sus proyectos y alcanzar
                                resultados reales.
                            </p>
                            <a href="#contacto" className="about-cta-btn">Contactanos</a>
                        </div>
                        <div className="who-we-are-image">
                            {/* Placeholder for pixel art character */}
                            <img src="/Icono Loislive.webp" alt="Loislive Character" />
                        </div>
                    </div>
                </FadeIn>
            </section>

            {/* Mission and Vision Section */}
            <section className="mission-vision-section">
                <FadeIn>
                    <div className="mission-vision-container">
                        <div className="mv-card mission-card">
                            <div className="mv-icon">🚀</div>
                            <h3>Misión</h3>
                            <p>
                                Ayudar a emprendedores y empresas a digitalizar sus negocios
                                a través de soluciones tecnológicas innovadoras, diseño estratégico
                                y marketing efectivo, impulsando su crecimiento y competitividad
                                en el mercado actual.
                            </p>
                        </div>
                        <div className="mv-card vision-card">
                            <div className="mv-icon">👁️</div>
                            <h3>Visión</h3>
                            <p>
                                Ser la agencia líder en transformación digital para PYMES y
                                emprendedores en Latinoamérica, reconocida por nuestra creatividad,
                                calidad humana y resultados tangibles que transforman negocios
                                y vidas.
                            </p>
                        </div>
                    </div>
                </FadeIn>
            </section>

            {/* Quick Contact Section */}
            <section id="contacto" className="quick-contact-section">
                <FadeIn>
                    <QuickContactForm />
                </FadeIn>
            </section>

            {/* Location Section */}
            <section className="location-section">
                <FadeIn>
                    <div className="location-container">
                        <div className="location-info">
                            <h2 className="section-title">Ubicación</h2>
                            <p className="location-desc">
                                Contáctanos a través de nuestro formulario para más información
                                sobre nuestra ubicación y número de teléfono.
                            </p>

                            <div className="location-details">
                                <div className="detail-item">
                                    <h4>Teléfono</h4>
                                    <p>+57 3170557573</p>
                                </div>
                                <div className="detail-item">
                                    <h4>Horario</h4>
                                    <p>Lunes a Sabado</p>
                                </div>
                            </div>
                        </div>
                        <div className="location-map">
                            <a
                                href="https://maps.app.goo.gl/URwhiJrP9PjL4pZ77"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="map-link"
                            >
                                <div className="map-placeholder">
                                    <span className="map-icon">🗺️</span>
                                    <span className="map-text">Ver ubicación en Google Maps</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </FadeIn>
            </section>
        </div>
    );
};

export default AboutUs;
