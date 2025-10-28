
import React, { useState } from 'react';
import { Page } from '../App';

interface HeaderProps {
    onNavLinkClick: (page: Page) => void;
}

const navLinks: { id: Page; label: string }[] = [
    { id: 'home', label: 'Inicio' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'como-funciona', label: 'Cómo Funciona' },
    { id: 'equipo', label: 'Equipo Médico' },
    { id: 'ubicacion', label: 'Ubicación' },
    { id: 'ayuda', label: 'Ayuda' },
];

const Header: React.FC<HeaderProps> = ({ onNavLinkClick }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLinkClick = (page: Page) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        onNavLinkClick(page);
        setMobileMenuOpen(false);
    };

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
                <a href="#" onClick={handleLinkClick('home')} className="text-2xl font-bold text-salud-primary-600">
                    Salud Digital
                </a>
                
                <div className="hidden md:flex space-x-6">
                    {navLinks.map(link => (
                        <a key={link.id} href="#" onClick={handleLinkClick(link.id)} className="text-gray-600 hover:text-salud-primary-600 font-medium">
                            {link.label}
                        </a>
                    ))}
                </div>
                
                <div className="hidden md:flex items-center space-x-4">
                    <a href="#" className="text-gray-600 hover:text-salud-primary-600 font-medium">Ingresar</a>
                    <a href="#" className="bg-salud-primary-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-salud-primary-700 transition-colors">
                        Agendar Cita
                    </a>
                </div>
                
                <div className="md:hidden">
                    <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600 hover:text-salud-primary-600">
                        <i data-lucide={isMobileMenuOpen ? 'x' : 'menu'} className="w-6 h-6"></i>
                    </button>
                </div>
            </nav>
            
            <div className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'} bg-white shadow-lg`}>
                {navLinks.map(link => (
                    <a key={link.id} href="#" onClick={handleLinkClick(link.id)} className="block px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-salud-primary-600">
                        {link.label}
                    </a>
                ))}
                <div className="border-t border-gray-200 px-4 py-3 space-y-3">
                    <a href="#" className="block w-full text-center bg-salud-primary-600 text-white px-4 py-2 rounded-lg font-medium shadow-sm hover:bg-salud-primary-700 transition-colors">
                        Agendar Cita
                    </a>
                    <a href="#" className="block w-full text-center text-gray-600 hover:bg-gray-100 font-medium px-4 py-2 rounded-lg">Ingresar</a>
                </div>
            </div>
        </header>
    );
};

export default Header;
