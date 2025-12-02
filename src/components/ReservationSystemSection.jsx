import './ReservationSystemSection.css';

const ReservationSystemSection = () => {
    return (
        <section className="reservation-section">
            <div className="reservation-overlay">
                <div className="reservation-content">
                    <h2 className="reservation-title">
                        Sistemas de <span className="reservation-highlight">reservas online</span>
                    </h2>
                    <p className="reservation-subtitle">
                        Un Sistema de Reservas Online permite agendar y gestionar reservas fácilmente.
                    </p>
                    <a
                        href="https://reservaciones.loislive.tech/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="reservation-cta"
                    >
                        Ver sistemas
                    </a>
                </div>
            </div>
        </section>
    );
};

export default ReservationSystemSection;
