import './Hero.css';
import FadeIn from './FadeIn';

const Hero = () => {
    return (
        <header className="hero-section">
            <FadeIn>
                <div className="hero-container">
                    <h1 className="hero-title">
                        SOLUCIONES DIGITALES QUE <br /> TRANSFORMAN NEGOCIOS
                    </h1>
                    <p className="hero-subtitle">
                        TODO LO QUE TU NEGOCIO NECESITA PARA ESTA ERA DIGITAL, LO ENCUENTRAS AQUÍ.
                    </p>

                    <a href="#contacto" className="hero-cta" aria-label="Contáctanos para soluciones digitales">
                        CONTÁCTANOS
                    </a>

                    <div className="hero-rating" aria-label="Calificación de 5 estrellas">
                        ★★★★★
                    </div>
                </div>
            </FadeIn>
        </header>
    );
};

export default Hero;
