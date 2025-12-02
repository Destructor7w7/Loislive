import ServiceHero from '../components/ServiceHero';
import FeatureCard from '../components/FeatureCard';
import FadeIn from '../components/FadeIn';
import VideoFeature from '../components/VideoFeature';
import BrandingShowcase from '../components/BrandingShowcase';
import ThumbnailGallery from '../components/ThumbnailGallery';
import YoutubeThumbnailSection from '../components/YoutubeThumbnailSection';
import DesignServicesSection from '../components/DesignServicesSection';
import './DigitalDesign.css';
// Import icons from react-icons
import { BsFolder, BsCalendarEvent, BsPencil, BsPeople, BsImage, BsCameraVideo, BsFileText } from 'react-icons/bs';
import { MdPets } from 'react-icons/md';

const DigitalDesign = () => {
    return (
        <div className="digital-design-page">
            <ServiceHero title="Diseño Digital" />

            {/* Features Section */}


            {/* Video Feature - 3D Section */}
            <VideoFeature
                title="Damos vida a tus ideas en"
                highlightText="3D"
                description="Transformamos ideas en experiencias visuales únicas. Con diseño y animación 3D, damos vida a conceptos que inspiran, impactan y comunican."
                videoUrl="https://videos.pexels.com/video-files/7832341/7832341-hd_1080_1920_25fps.mp4"
            />

            {/* YouTube Thumbnail Section */}
            <YoutubeThumbnailSection />

            {/* Branding Showcase Section */}
            <BrandingShowcase
                title="Creamos tu marca con propósito"
                subtitle="Te hacemos parte del proceso para que tu idea crezca y cobre vida a través de nosotros"
                images={[
                    { src: '/brand-example-1.jpg', alt: 'Brand design example 1' },
                    { src: '/brand-example-2.jpg', alt: 'Brand design example 2' },
                    { src: '/brand-example-3.jpg', alt: 'Brand design example 3' }
                ]}
            />

            {/* Thumbnail Gallery Portfolio */}
            {/* Thumbnail Gallery Portfolio - HIDDEN FOR NOW
            <ThumbnailGallery
                title="Nuestros Proyectos"
                subtitle="Explora algunos de nuestros trabajos más recientes"
                thumbnails={[
                    { image: '/thumbnail-design-1.jpg', title: 'Identidad de Marca', category: 'Diseño' },
                    { image: '/thumbnail-video-1.jpg', title: 'Producción Audiovisual', category: 'Video' },
                    { image: '/thumbnail-social-1.jpg', title: 'Contenido para Redes', category: 'Social Media' },
                    { image: '/thumbnail-design-1.jpg', title: 'Diseño Editorial', category: 'Diseño' },
                    { image: '/thumbnail-video-1.jpg', title: 'Video Promocional', category: 'Video' },
                    { image: '/thumbnail-social-1.jpg', title: 'Campaña Digital', category: 'Social Media' }
                ]}
            />
            */}

            {/* Design Services Section */}
            <DesignServicesSection />
        </div>
    );
};

export default DigitalDesign;
