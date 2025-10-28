
import React from 'react';

const EmergencyBanner: React.FC = () => {
    return (
        <div className="fixed bottom-0 left-0 w-full bg-red-600 text-white p-3 z-40 shadow-lg">
            <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-center items-center text-center gap-2 sm:gap-4">
                <a href="tel:107" className="inline-block bg-white text-red-600 px-4 py-1.5 rounded-md text-sm font-bold uppercase shadow-md hover:bg-red-50">
                    EMERGENCIA
                </a>
                <span className="font-medium text-sm">Si tienes una emergencia médica, llama al <strong>107</strong> inmediatamente.</span>
            </div>
        </div>
    );
};

export default EmergencyBanner;
