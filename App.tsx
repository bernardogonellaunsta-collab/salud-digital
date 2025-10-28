
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import EmergencyBanner from './components/EmergencyBanner';

import Home from './pages/Home';
import Services from './pages/Services';
import HowItWorks from './pages/HowItWorks';
import Team from './pages/Team';
import Location from './pages/Location';
import Help from './pages/Help';

// This is a global declaration for the 'lucide' library loaded from CDN.
declare global {
    interface Window {
        lucide: {
            createIcons: () => void;
        };
    }
}

export type Page = 'home' | 'servicios' | 'como-funciona' | 'equipo' | 'ubicacion' | 'ayuda';

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<Page>('home');

    useEffect(() => {
        // This effect runs after every render, ensuring icons are created.
        if (window.lucide) {
            window.lucide.createIcons();
        }
    });

    const renderPage = () => {
        switch (currentPage) {
            case 'servicios':
                return <Services />;
            case 'como-funciona':
                return <HowItWorks onNavLinkClick={handlePageChange} />;
            case 'equipo':
                return <Team />;
            case 'ubicacion':
                return <Location />;
            case 'ayuda':
                return <Help />;
            case 'home':
            default:
                return <Home onNavLinkClick={handlePageChange}/>;
        }
    };

    const handlePageChange = (page: Page) => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
    };

    return (
        <>
            <Header onNavLinkClick={handlePageChange} />
            <main className="flex-grow">
                {renderPage()}
            </main>
            <Footer onNavLinkClick={handlePageChange} />
            <EmergencyBanner />
        </>
    );
};

export default App;
