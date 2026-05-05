import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Characters from './pages/Characters';
import News from './pages/News';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import './App.css';

function App() {
    const saved = localStorage.getItem('theme') || 'dark';
    const [theme, setTheme] = useState(saved);

    useEffect(() => {
        localStorage.setItem('theme', theme);
        // Додаємо клас теми на body
        document.body.className = theme === 'dark' ? 'theme-dark' : 'theme-light';
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
    };

    return (
        <BrowserRouter>
            <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                <Navbar theme={theme} toggleTheme={toggleTheme} />
                <main style={{ flex: 1 }}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/characters" element={<Characters />} />
                        <Route path="/news" element={<News />} />
                        <Route path="/gallery" element={<Gallery />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>
                <footer>
                    <p>DimaL007, Five Nights At Stickman &copy; 2026</p>
                </footer>
            </div>
        </BrowserRouter>
    );
}

export default App;