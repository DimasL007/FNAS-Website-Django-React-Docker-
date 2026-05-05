import { useState, useEffect } from 'react';
import api from '../api';

function News() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selected, setSelected] = useState(null); // вибрана новина для модалки

    useEffect(() => {
        api.get('/news/')
            .then(res => {
                setNews(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Помилка завантаження новин:', err);
                setError('Не вдалося завантажити новини');
                setLoading(false);
            });
    }, []);

    // Блокуємо скрол, коли модалка відкрита
    useEffect(() => {
        document.body.classList.toggle('modal-open', !!selected);
        return () => document.body.classList.remove('modal-open');
    }, [selected]);

    const openModal = (item) => setSelected(item);
    const closeModal = () => setSelected(null);

    if (loading) return <section className="section"><p>Завантаження...</p></section>;
    if (error) return <section className="section"><p style={{ color: '#cc0000' }}>{error}</p></section>;

    return (
        <>
            <section className="section">
                <h1>Новини</h1>
                {news.length === 0 ? (
                    <p>Новин поки немає.</p>
                ) : (
                    <div className="news-grid">
                        {news.map(item => (
                            <div
                                key={item.id}
                                className="news-card news-preview"
                                onClick={() => openModal(item)}
                            >
                                <h2>{item.title}</h2>
                                <span className="news-date">
                                    {item.created_at
                                        ? new Date(item.created_at).toLocaleDateString('uk-UA')
                                        : '—'}
                                </span>
                                <p>
                                    {item.content
                                        ? item.content.split(' ').slice(0, 20).join(' ') + '...'
                                        : '—'}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* NEWS MODAL — як у Django */}
            {selected && (
                <div
                    className="lightbox"
                    style={{ display: 'flex' }}
                    onClick={closeModal}
                >
                    <span className="lightbox-close" onClick={closeModal}>&times;</span>
                    <div
                        className="news-modal-content"
                        onClick={e => e.stopPropagation()}
                    >
                        <h2 id="newsModalTitle">{selected.title}</h2>
                        <div className="news-date" id="newsModalDate">
                            {selected.created_at
                                ? new Date(selected.created_at).toLocaleDateString('uk-UA')
                                : '—'}
                        </div>
                        <div
                            id="newsModalContent"
                            style={{
                                marginTop: '20px',
                                borderTop: '1px solid var(--border)',
                                paddingTop: '20px',
                                fontSize: '11px',
                                lineHeight: '2',
                                whiteSpace: 'pre-wrap',
                            }}
                        >
                            {selected.content}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default News;