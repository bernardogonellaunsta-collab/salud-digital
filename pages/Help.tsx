
import React from 'react';

const FaqItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => (
    <details className="bg-gray-50 p-4 rounded-lg border border-gray-200 group">
        <summary className="font-semibold cursor-pointer list-none flex justify-between items-center">
            {question}
            <span className="transition-transform transform group-open:rotate-180">
                <i data-lucide="chevron-down" className="w-5 h-5"></i>
            </span>
        </summary>
        <div className="mt-3 pt-3 border-t border-gray-200 text-gray-700">
            {children}
        </div>
    </details>
);

const Help: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 max-w-3xl">
            <h1 className="text-4xl font-bold mb-8 text-center">Preguntas Frecuentes (Ayuda)</h1>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4 text-salud-primary-800">Sobre la Consulta</h2>
            <div className="space-y-4">
                <FaqItem question="¿Las recetas son válidas en farmacias?">
                    <p>Sí, todas nuestras recetas digitales cuentan con firma digital de un médico matriculado y son válidas en todo el territorio nacional, de acuerdo a la legislación vigente.</p>
                </FaqItem>
                <FaqItem question="¿Qué pasa si se corta internet durante la consulta?">
                    <p>No te preocupes. Si la conexión se interrumpe, el médico intentará reconectarse. Si no es posible, nuestro equipo de soporte se pondrá en contacto contigo para reprogramar la consulta sin costo adicional.</p>
                </FaqItem>
                 <FaqItem question="¿Cuánto dura una consulta?">
                    <p>La duración estándar de una consulta es de aproximadamente 15 a 20 minutos, tiempo suficiente para abordar la mayoría de las inquietudes. Si necesitas más tiempo, puedes conversarlo con el profesional.</p>
                </FaqItem>
            </div>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4 text-salud-primary-800">Seguridad y Privacidad</h2>
            <div className="space-y-4">
                <FaqItem question="¿Cómo protegen mis datos médicos?">
                    <p>Utilizamos encriptación de extremo a extremo para todas las videollamadas y almacenamos tu información médica en servidores seguros que cumplen con las normativas de protección de datos personales. Tu historial es estrictamente confidencial.</p>
                </FaqItem>
                 <FaqItem question="¿Quién puede ver mi historial médico?">
                    <p>Solo tú y los profesionales médicos que te atiendan a través de nuestra plataforma tienen acceso a tu historial. No compartimos tu información con terceros sin tu consentimiento explícito.</p>
                </FaqItem>
            </div>
        </div>
    );
};

export default Help;
