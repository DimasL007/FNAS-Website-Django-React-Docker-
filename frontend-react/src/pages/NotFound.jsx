import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div className="error-page">
            <h1>404</h1>
            <p>Схоже, ти заблукав у офісі. Повертайся на головну!</p>
            <Link to="/" className="btn-download">На головну</Link>
        </div>
    );
}

export default NotFound;