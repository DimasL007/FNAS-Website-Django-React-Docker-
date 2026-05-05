import { useState, useEffect } from 'react';
import api from '../api';
import { getCookie } from '../utils';

function Contact() {
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message_type: 'other',
        message: '',
    });
    const [sending, setSending] = useState(false);
    const [error, setError] = useState(null);
    const [csrfToken, setCsrfToken] = useState('');

    useEffect(() => {
        api.get('/feedback/')
            .then(() => {
                const token = getCookie('csrftoken');
                if (token) setCsrfToken(token);
            })
            .catch(() => {});
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSending(true);
        setError(null);

        api.post('/feedback/', formData, {
            headers: {
                'X-CSRFToken': csrfToken,
            },
        })
            .then(() => {
                setSubmitted(true);
                setSending(false);
            })
            .catch(err => {
                console.error('Помилка відправки:', err);
                setError('Не вдалося надіслати повідомлення. Спробуйте ще раз.');
                setSending(false);
            });
    };

    if (submitted) {
        return (
            <section className="section" style={{ textAlign: 'center' }}>
                <h1>Дякуємо за повідомлення!</h1>
                <p style={{ marginBottom: '30px', fontSize: '10px', lineHeight: '2' }}>
                    Ми отримали ваше звернення і розглянемо його найближчим часом.
                </p>
                <a href="/" className="btn-download">Повернутись на головну сторінку</a>
            </section>
        );
    }

    return (
        <section className="section">
            <h1>Зворотний зв'язок</h1>

            {error && (
                <p style={{ color: '#cc0000', marginBottom: '20px' }}>{error}</p>
            )}

            <form onSubmit={handleSubmit}>
                <p>
                    <label htmlFor="id_name">Ім'я:</label>
                    <input
                        type="text"
                        id="id_name"
                        name="name"
                        placeholder="Ваше ім'я"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </p>
                <p>
                    <label htmlFor="id_email">Email:</label>
                    <input
                        type="email"
                        id="id_email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </p>
                <p>
                    <label htmlFor="id_message_type">Тип звернення:</label>
                    <select
                        id="id_message_type"
                        name="message_type"
                        value={formData.message_type}
                        onChange={handleChange}
                    >
                        <option value="other">Інше</option>
                        <option value="bug">Репорт багу</option>
                        <option value="suggestion">Пропозиція</option>
                    </select>
                </p>
                <p>
                    <label htmlFor="id_message">Повідомлення:</label>
                    <textarea
                        id="id_message"
                        name="message"
                        rows="5"
                        placeholder="Ваше повідомлення..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                    ></textarea>
                </p>
                <button type="submit" disabled={sending}>
                    {sending ? 'Надсилання...' : 'Надіслати'}
                </button>
            </form>
        </section>
    );
}

export default Contact;