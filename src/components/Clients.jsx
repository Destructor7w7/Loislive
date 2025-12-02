import './Clients.css';
import FadeIn from './FadeIn';

const Clients = () => {
    const clients = [
        {
            id: 1,
            name: "Dormilandia",
            logo: "/DormilandiaLoislive.webp"
        },
        {
            id: 2,
            name: "D'Linaje Real",
            logo: "/Dlinajereal.webp"
        },
        {
            id: 3,
            name: "Pharma Servis SAS",
            logo: "/Pharma-servis-sas.webp"
        },
        {
            id: 4,
            name: "Servielectronica CV",
            logo: "/servielectronicacv.webp"
        }
    ];

    return (
        <section className="clients-section" id="clientes">
            <FadeIn>
                <div className="clients-container">
                    <h2 className="clients-title">NUESTROS CLIENTES</h2>

                    <div className="clients-grid">
                        {/* First set of logos */}
                        {clients.map((client) => (
                            <div key={client.id} className="client-item">
                                <img src={client.logo} alt={client.name} className="client-logo" />
                            </div>
                        ))}
                        {/* Duplicate set for seamless loop */}
                        {clients.map((client) => (
                            <div key={`${client.id}-duplicate`} className="client-item">
                                <img src={client.logo} alt={client.name} className="client-logo" />
                            </div>
                        ))}
                    </div>
                </div>
            </FadeIn>
        </section>
    );
};

export default Clients;
