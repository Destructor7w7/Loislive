import './ContentMarketingSection.css';

const ContentMarketingSection = () => {
    return (
        <section className="content-marketing-section">
            <div className="content-marketing-content">
                <h2 className="content-marketing-title">
                    Impulsa <span className="content-marketing-highlight">tu marca</span>
                    {' '}con contenido auténtico
                </h2>
                <p className="content-marketing-description">
                    Conectamos tu marca con las personas a través de contenido
                    auténtico y estratégico.
                </p>
                <a
                    href="#contacto"
                    className="content-marketing-cta"
                >
                    Contáctanos
                </a>
            </div>
        </section>
    );
};

export default ContentMarketingSection;
