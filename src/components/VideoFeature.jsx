import './VideoFeature.css';
import Contact from './Contact';

const VideoFeature = ({ title, highlightText, description, videoUrl }) => {
    return (
        <section className="video-feature-section">
            <video className="video-background" autoPlay loop muted playsInline>
                <source src={videoUrl} type="video/mp4" />
            </video>
            <div className="video-overlay"></div>
            <div className="video-feature-content">
                <h2 className="video-feature-title">
                    {title} <span className="highlight-3d">{highlightText}</span>
                </h2>
                <p className="video-feature-description">{description}</p>
                <Contact />
            </div>
        </section>
    );
};

export default VideoFeature;
