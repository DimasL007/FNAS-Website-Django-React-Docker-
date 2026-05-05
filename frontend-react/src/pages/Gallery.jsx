import { useState, useEffect } from 'react';
import api from '../api';
import { getImageUrl } from '../utils';

function Gallery() {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selected, setSelected] = useState(null); // вибране зображення для лайтбоксу

    useEffect(() => {
        api.get('/gallery/')
            .then(res => {
                setImages(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Помилка завантаження галереї:', err);
                setError('Не вдалося завантажити галерею');
                setLoading(false);
            });
    }, []);

    // Блокуємо скрол, коли лайтбокс відкритий
    useEffect(() => {
        document.body.classList.toggle('modal-open', !!selected);
        return () => document.body.classList.remove('modal-open');
    }, [selected]);

    const openLightbox = (img) => setSelected(img);
    const closeLightbox = () => setSelected(null);

    if (loading) return <section className="section"><p>Завантаження...</p></section>;
    if (error) return <section className="section"><p style={{ color: '#cc0000' }}>{error}</p></section>;

    return (
        <>
            <section className="section">
                <h1>Медіагалерея</h1>
                {images.length === 0 ? (
                    <p>Зображень поки немає.</p>
                ) : (
                    <div className="gallery-grid">
                        {images.map(img => {
                            const imgUrl = getImageUrl(img.image);
                            return (
                                <figure key={img.id}>
                                    {imgUrl ? (
                                        <img
                                            src={imgUrl}
                                            alt={img.title}
                                            className="gallery-img"
                                            onClick={() => openLightbox({ ...img, imageUrl: imgUrl })}
                                        />
                                    ) : (
                                        <div style={{
                                            width: '100%',
                                            height: '160px',
                                            background: 'var(--bg-card2)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--text-muted)',
                                        }}>
                                            [ФОТО]
                                        </div>
                                    )}
                                    <figcaption>{img.title}</figcaption>
                                </figure>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* LIGHTBOX — як у Django */}
            {selected && (
                <div
                    id="lightbox"
                    className="lightbox"
                    style={{ display: 'flex' }}
                    onClick={closeLightbox}
                >
                    <span className="lightbox-close" onClick={closeLightbox}>&times;</span>
                    <img
                        id="lightbox-img"
                        className="lightbox-img"
                        src={selected.imageUrl}
                        alt={selected.title}
                    />
                </div>
            )}
        </>
    );
}

export default Gallery;