import { useState, useEffect } from 'react';
import api from '../api';
import { getImageUrl } from '../utils';

function Characters() {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        api.get('/characters/')
            .then(res => { setCharacters(res.data); setLoading(false); })
            .catch(err => { setError('Не вдалося завантажити персонажів'); setLoading(false); });
    }, []);

    useEffect(() => {
        document.body.classList.toggle('modal-open', !!selected);
        return () => document.body.classList.remove('modal-open');
    }, [selected]);

    const openModal = (char) => setSelected(char);
    const closeModal = () => setSelected(null);

    if (loading) return <section className="section"><p>Завантаження...</p></section>;
    if (error) return <section className="section"><p style={{ color: '#cc0000' }}>{error}</p></section>;

    return (
        <>
            <section className="section">
                <h1>Персонажі</h1>
                {characters.length === 0 ? (
                    <p>Персонажів поки немає.</p>
                ) : (
                    <div className="characters-grid">
                        {characters.map(char => {
                            const imgUrl = getImageUrl(char.image);
                            return (
                                <div
                                    key={char.id}
                                    className="character-card character-preview"
                                    onClick={() => openModal(char)}
                                >
                                    {imgUrl ? (
                                        <img src={imgUrl} alt={char.name} />
                                    ) : (
                                        <div className="character-no-image">?</div>
                                    )}
                                    <div className="character-card-body">
                                        <h2>{char.name}</h2>
                                        <p>
                                            {char.description
                                                ? char.description.substring(0, 80) + '...'
                                                : 'Опис відсутній'}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            {selected && (
                <div
                    className="lightbox"
                    style={{ display: 'flex' }}
                    onClick={closeModal}
                >
                    <span className="lightbox-close" onClick={closeModal}>&times;</span>
                    <div
                        className="character-modal-content"
                        onClick={e => e.stopPropagation()}
                    >
                        {selected.image && (
                            <img
                                src={getImageUrl(selected.image)}
                                alt={selected.name}
                            />
                        )}
                        <h2>{selected.name}</h2>
                        <p>{selected.description}</p>
                        {selected.history && (
                            <div id="modalHistory" style={{ whiteSpace: 'pre-wrap' }}>
                                {selected.history}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}

export default Characters;