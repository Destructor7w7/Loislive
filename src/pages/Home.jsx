import Hero from '../components/Hero'
import Services from '../components/Services'
import ContactUs from '../components/ContactUs'
import Clients from '../components/Clients'

const Home = () => {
    return (
        <main className="main-content" id="main">
            <Hero />
            <Services />
            <ContactUs />
            <Clients />
        </main>
    );
};

export default Home;
