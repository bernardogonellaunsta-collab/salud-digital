
import React from 'react';

const Location: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-bold mb-6 text-center">Nuestros Puntos de Atención</h1>
            <p className="text-lg text-center max-w-3xl mx-auto mb-12 text-gray-600">
                Para pacientes que no tienen acceso a internet, un dispositivo, o para quienes necesiten una consulta presencial, pueden visitar nuestros puntos adheridos.
                Aquí podrá ver la ubicación de CAPS, hospitales y postas sanitarias que brindan el servicio en la provincia de Tucumán.
            </p>
            <div className="rounded-lg overflow-hidden shadow-xl border border-gray-200">
                <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d803323.018596696!2d-65.7346765715872!3d-27.05432070114064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9422452b36855555%3A0x2af33f5b3a32360!2sTucum%C3%A1n%2C%20Argentina!5e0!3m2!1ses-419!2sus!4v1698171125210!5m2!1ses-419!2sus" 
                    width="100%" 
                    height="600" 
                    style={{ border: 0 }} 
                    allowFullScreen={true}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade">
                </iframe>
            </div>
        </div>
    );
};

export default Location;
