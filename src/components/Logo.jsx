import { Link } from 'react-router-dom';

const Logo = () => {
    return (
        <div className="left">
            <Link to="/">
                <img src="/Logo.webp" alt="Loislive" className="logo-img" />
            </Link>
        </div>
    );
};

export default Logo;
