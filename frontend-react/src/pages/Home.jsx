import { Link } from 'react-router-dom';

function Home() {
    return (
        <>
            <div className="home-wrapper">
                <div className="home-box">
                    <h1 className="home-title">Five Nights At Stickman</h1>
                    <p className="home-description">
                        Пародія на FNAF — збірник найкращих геймплейних механік в одній грі.
                    </p>
                    <a
                        href="https://gamejolt.com/games/FNAS/581880"
                        className="btn-download"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Завантажити гру
                    </a>
                    <div className="version-badge">v1.24.1</div>
                </div>
            </div>
        </>
    );
}

export default Home;