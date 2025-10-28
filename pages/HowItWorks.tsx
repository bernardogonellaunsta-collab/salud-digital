
import React from 'react';
import { Page } from '../App';

interface HowItWorksProps {
    onNavLinkClick: (page: Page) => void;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ onNavLinkClick }) => {
    const handleLinkClick = (page: Page) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        onNavLinkClick(page);
    };

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-bold mb-8">Cómo Funciona (Detalle)</h1>
            <p className="text-lg mb-6 text-gray-600">
                Acceder a una consulta médica nunca fue tan fácil. Sigue estos simples pasos para conectar con un profesional de la salud en minutos.
            </p>
            
            <h2 className="text-3xl font-bold mb-4 mt-12 text-salud-primary-800">Requisitos Técnicos</h2>
            <p className="text-lg mb-6 text-gray-600">Para asegurar una videoconsulta de calidad, necesitarás:</p>
            <ul className="list-disc list-inside text-lg space-y-3 mb-6 bg-gray-50 p-6 rounded-lg border border-gray-200">
                <li><strong className="font-semibold text-gray-800">Conexión a internet estable</strong> (Wi-Fi o datos móviles 4G/5G).</li>
                <li>Un <strong className="font-semibold text-gray-800">smartphone, tablet o computadora</strong> con cámara y micrófono funcionales.</li>
                <li>Un <strong className="font-semibold text-gray-800">lugar privado y tranquilo</strong> para poder hablar con el médico sin interrupciones.</li>
            </ul>
            
            <h2 className="text-3xl font-bold mb-4 mt-12 text-salud-primary-800">¿No tienes internet o un dispositivo?</h2>
            <div className="bg-salud-primary-50 border-l-4 border-salud-primary-500 p-6 rounded-r-lg">
                <p className="text-lg mb-2 text-gray-800">
                    ¡No es un problema! Puedes acercarte a una de nuestras postas sanitarias adheridas (ubicadas en colegios, ministerios y Centros de Atención Primaria de la Salud - CAPS).
                </p>
                <p className="text-lg text-gray-700">
                    En estos puntos de atención encontrarás todo lo necesario: dispositivos con conexión a internet y un espacio adecuado para realizar tu consulta de telemedicina.
                </p>
                <p className="mt-4">
                    Consulta las ubicaciones disponibles <a href="#" onClick={handleLinkClick('ubicacion')} className="text-salud-primary-600 font-semibold underline hover:text-salud-primary-800">aquí</a>.
                </p>
            </div>

            <h2 className="text-3xl font-bold mb-4 mt-12 text-salud-primary-800">Nuestra Tecnología Segura</h2>
            <p className="text-lg text-gray-600">
                Tu privacidad y la seguridad de tu información médica son nuestra máxima prioridad. Toda la comunicación y los datos compartidos en nuestra plataforma están encriptados y cumplen con la Ley de Protección de Datos Personales N° 25.326. Puedes estar seguro de que tu consulta es completamente confidencial.
            </p>
        </div>
    );
};

export default HowItWorks;
