import { useState } from 'react';
import './QuickContactForm.css';

const QuickContactForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });

        try {
            const response = await fetch('http://localhost/LOISLIVE/Loislive/public/api/contact.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();

            if (result.status === 'success') {
                setStatus({ type: 'success', message: '¡Mensaje enviado con éxito!' });
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus({ type: 'error', message: 'Error al enviar el mensaje. Inténtalo de nuevo.' });
            }
        } catch (error) {
            console.error('Error:', error);
            setStatus({ type: 'error', message: 'Error de conexión. Verifica tu servidor.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="quick-contact-container">
            <div className="quick-contact-header">
                <h2 className="quick-contact-title">Contacto Rápido</h2>
                <p className="quick-contact-subtitle">
                    Complete el formulario para contactarnos. Estamos ubicados
                    en su área. Llámenos para más información.
                </p>
            </div>

            <form className="quick-contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Nombre completo del contacto</label>
                    <input
                        type="text"
                        id="name"
                        placeholder="Escribe tu nombre aquí"
                        className="form-input"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Correo electrónico del contacto*</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Escribe tu email aquí"
                        className="form-input"
                        required
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="message">Mensaje o consulta*</label>
                    <textarea
                        id="message"
                        placeholder="Escribe tu mensaje aquí"
                        className="form-textarea"
                        required
                        value={formData.message}
                        onChange={handleChange}
                    ></textarea>
                </div>

                {status.message && (
                    <div className={`status-message ${status.type}`}>
                        {status.message}
                    </div>
                )}

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? 'Enviando...' : 'Enviar formulario de contacto'}
                </button>
            </form>
        </div>
    );
};

export default QuickContactForm;
