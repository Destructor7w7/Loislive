import './FeatureCard.css';

const FeatureCard = ({ title, description, cta, ctaLink, ctaType = 'button' }) => {
    const handleClick = () => {
        if (ctaType === 'phone') {
            window.location.href = `tel:${ctaLink}`;
        } else if (ctaType === 'email') {
            window.location.href = `mailto:${ctaLink}`;
        } else {
            window.location.href = ctaLink;
        }
    };

    return (
        <div className="feature-card">
            <div className="feature-card-content">
                <h3 className="feature-card-title">{title}</h3>
                <p className="feature-card-description">{description}</p>
                {cta && (
                    <button
                        className="feature-card-cta"
                        onClick={handleClick}
                    >
                        {cta}
                    </button>
                )}
            </div>
        </div>
    );
};

export default FeatureCard;
