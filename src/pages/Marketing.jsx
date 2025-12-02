import ServiceHero from '../components/ServiceHero';
import FeatureCard from '../components/FeatureCard';
import FadeIn from '../components/FadeIn';
import ContentMarketingSection from '../components/ContentMarketingSection';
import SocialMediaMarketingSection from '../components/SocialMediaMarketingSection';
import MarketingServicesSection from '../components/MarketingServicesSection';
import '../pages/DigitalDesign.css';

const Marketing = () => {
    return (
        <div className="digital-design-page">
            <ServiceHero title="Marketing Digital" />
<ContentMarketingSection />
            <SocialMediaMarketingSection />

            {/* Content Marketing Section */}
            
            <MarketingServicesSection />

        </div>
    );
};

export default Marketing;
