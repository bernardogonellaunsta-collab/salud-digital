
import React from 'react';

const Services: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-bold mb-8">Nuestros Servicios y Especialidades</h1>
            <p className="text-lg mb-8 text-gray-600">
                Ofrecemos una amplia gama de especialidades médicas para cubrir tus necesidades de salud desde la comodidad de tu hogar. A continuación, encontrarás un listado detallado de nuestros servicios.
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <h3 className="text-2xl font-semibold mb-3 text-salud-primary-700">Medicina General</h3>
                    <p className="mb-4 text-gray-600">
                        Atención primaria para síntomas comunes como resfriados, gripes, dolores de cabeza, problemas digestivos, chequeos de rutina y consultas generales sobre tu salud. Ideal para un primer diagnóstico.
                    </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <h3 className="text-2xl font-semibold mb-3 text-salud-primary-700">Salud Mental</h3>
                    <p className="mb-4 text-gray-600">
                        Consultas con psicólogos y psiquiatras para tu bienestar emocional. Tratamos ansiedad, depresión, estrés, problemas de pareja y más, en un entorno seguro y confidencial.
                    </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <h3 className="text-2xl font-semibold mb-3 text-salud-primary-700">Pediatría</h3>
                    <p className="mb-4 text-gray-600">
                        Cuidado de la salud de niños y adolescentes. Consultas sobre crecimiento, desarrollo, enfermedades comunes de la infancia, vacunación y orientación para padres.
                    </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                    <h3 className="text-2xl font-semibold mb-3 text-salud-primary-700">Cardiología</h3>
                    <p className="mb-4 text-gray-600">
                        Seguimiento de condiciones cardíacas, control de presión arterial, interpretación de estudios como electrocardiogramas y asesoramiento sobre hábitos saludables para el corazón.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Services;
