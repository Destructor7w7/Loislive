import ServiceHero from '../components/ServiceHero';
import FeatureCard from '../components/FeatureCard';
import FadeIn from '../components/FadeIn';
import ECommerceSection from '../components/ECommerceSection';
import DigitalCatalogSection from '../components/DigitalCatalogSection';
import ReservationSystemSection from '../components/ReservationSystemSection';
import SolutionsSection from '../components/SolutionsSection';
import '../pages/DigitalDesign.css'; // Reusing the same CSS for consistency

const Development = () => {
    return (
        <div className="digital-design-page">
            <ServiceHero title="Desarrollos Personalizados" />
            <DigitalCatalogSection />
            <ReservationSystemSection />
            <ECommerceSection />
            <SolutionsSection />
        </div>
    );
};

export default Development;
