
import React from 'react';
import { Page } from '../App';

interface FooterProps {
    onNavLinkClick: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavLinkClick }) => {
    const handleLinkClick = (page: Page) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        onNavLinkClick(page);
    };

    return (
        <footer className="bg-gray-800 text-white mt-auto pt-20 pb-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Salud Digital</h3>
                        <p className="text-gray-400">Atención médica confiable, siempre cerca tuyo.</p>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Navegación</h4>
                        <ul className="space-y-2">
                            <li><a href="#" onClick={handleLinkClick('servicios')} className="text-gray-400 hover:text-white">Servicios</a></li>
                            <li><a href="#" onClick={handleLinkClick('equipo')} className="text-gray-400 hover:text-white">Equipo Médico</a></li>
                            <li><a href="#" onClick={handleLinkClick('como-funciona')} className="text-gray-400 hover:text-white">Cómo Funciona</a></li>
                            <li><a href="#" onClick={handleLinkClick('ayuda')} className="text-gray-400 hover:text-white">Ayuda</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-white">Términos y Condiciones</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white">Política de Privacidad</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-white">Consentimiento Informado</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Soporte</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-white">Contacto (No emergencias)</a></li>
                            <li><span className="text-gray-400">soporte@salud-digital.com</span></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500 text-sm">
                    &copy; 2024 Salud Digital. Todos los derechos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
