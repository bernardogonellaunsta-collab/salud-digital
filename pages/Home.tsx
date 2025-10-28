import React, { useRef } from 'react';
import { Page } from '../App';

interface HomeProps {
    onNavLinkClick: (page: Page) => void;
}

const services = [
    { name: 'Medicina General', icon: 'heart-pulse' },
    { name: 'Pediatría', icon: 'baby' },
    { name: 'Salud Mental', icon: 'brain' },
    { name: 'Cardiología', icon: 'activity' },
    { name: 'Ginecología', icon: 'woman' },
    { name: 'Dermatología', icon: 'pilcrow' },
    { name: 'Lectura de Exámenes', icon: 'file-sliders' },
    { name: 'Endocrinología', icon: 'syringe' },
    { name: 'Renovación de Recetas', icon: 'clipboard-plus' },
    { name: 'Otras Especialidades', icon: 'more-horizontal' },
];

const doctors = [
    { name: 'Dra. Ana López', specialty: 'Medicina General', license: '12345', img: 'Dra.+López' },
    { name: 'Dr. Carlos García', specialty: 'Cardiología', license: '67890', img: 'Dr.+García' },
    { name: 'Lic. María Fernández', specialty: 'Psicología', license: '54321', img: 'Lic.+Fernández' },
    { name: 'Dr. Juan Martinez', specialty: 'Pediatría', license: '11223', img: 'Dr.+Martinez' },
];

const Home: React.FC<HomeProps> = ({ onNavLinkClick }) => {
    const carouselRef = useRef<HTMLDivElement>(null);

    const handleScroll = (direction: 'left' | 'right') => {
        if (carouselRef.current) {
            const cardWidth = 320 + 32; // w-80 (320px) + space-x-8 (32px)
            const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
            carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };
    
    const handleLinkClick = (page: Page) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        onNavLinkClick(page);
    };

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-salud-primary-50 py-12 md:py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
                    <div className="w-full text-center">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-salud-primary-800 mb-4">
                            Atención médica, desde donde estés.
                        </h1>
                        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                            Conecta con médicos certificados por videollamada para consultas, diagnósticos y recetas. Fácil, seguro y sin salir de casa.
                        </p>
                        <a href="#" className="inline-block bg-salud-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-salud-primary-700 transition-transform transform hover:scale-105">
                            Agendar Consulta Ahora
                        </a>
                        <div className="mt-8 flex flex-wrap justify-center items-center space-x-4 md:space-x-8 text-gray-500 font-medium">
                            <div className="flex items-center space-x-2 mb-2 md:mb-0">
                                <i data-lucide="shield-check" className="w-5 h-5 text-salud-green-500"></i>
                                <span>Plataforma Segura</span>
                            </div>
                            <div className="flex items-center space-x-2 mb-2 md:mb-0">
                                <i data-lucide="stethoscope" className="w-5 h-5 text-salud-green-500"></i>
                                <span>Médicos Matriculados</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <i data-lucide="file-text" className="w-5 h-5 text-salud-green-500"></i>
                                <span>Recetas Digitales Válidas</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Simple en 4 pasos</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                        <div className="flex flex-col items-center">
                            <div className="bg-salud-primary-100 text-salud-primary-600 rounded-full p-4 mb-4"><i data-lucide="list-checks" className="w-10 h-10"></i></div>
                            <h3 className="text-xl font-semibold mb-2">1. Elige</h3>
                            <p className="text-gray-600">Selecciona la especialidad o el motivo de consulta que necesitas.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="bg-salud-primary-100 text-salud-primary-600 rounded-full p-4 mb-4"><i data-lucide="calendar-days" className="w-10 h-10"></i></div>
                            <h3 className="text-xl font-semibold mb-2">2. Agenda</h3>
                            <p className="text-gray-600">Escoge el día, la hora y el profesional de tu preferencia.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="bg-salud-primary-100 text-salud-primary-600 rounded-full p-4 mb-4"><i data-lucide="video" className="w-10 h-10"></i></div>
                            <h3 className="text-xl font-semibold mb-2">3. Conecta</h3>
                            <p className="text-gray-600">Únete a tu videoconsulta segura desde tu móvil o computadora.</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="bg-salud-primary-100 text-salud-primary-600 rounded-full p-4 mb-4"><i data-lucide="clipboard-check" className="w-10 h-10"></i></div>
                            <h3 className="text-xl font-semibold mb-2">4. Resuelve</h3>
                            <p className="text-gray-600">Recibe tu diagnóstico, plan de tratamiento y recetas digitales al instante.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Services */}
            <section className="bg-gray-50 py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Nuestros Servicios Principales</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {services.map(service => (
                            <div key={service.name} className="bg-white p-6 rounded-lg shadow-sm text-center hover:shadow-lg transition-shadow">
                                <i data-lucide={service.icon} className="w-12 h-12 text-salud-primary-600 mx-auto mb-4"></i>
                                <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Disclaimer */}
            <section className="bg-red-50 border-t border-b border-red-200 py-12">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <i data-lucide="alert-triangle" className="w-16 h-16 text-red-600 mx-auto mb-4"></i>
                    <h2 className="text-3xl font-bold text-red-800 mb-4">Qué NO tratamos</h2>
                    <p className="text-lg text-red-700 max-w-2xl mx-auto mb-6">
                        Nuestra plataforma no está diseñada para emergencias médicas. Si estás experimentando una situación de riesgo, dolor de pecho, dificultad para respirar o cualquier síntoma grave, por favor contacta a tu servicio de emergencia local.
                    </p>
                    <a href="tel:107" className="inline-block bg-red-600 text-white px-8 py-3 rounded-lg text-lg font-semibold shadow-lg hover:bg-red-700 transition-colors">
                        Llamar a Emergencias (107)
                    </a>
                </div>
            </section>

            {/* Professionals Carousel */}
            <section className="bg-salud-primary-50 py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">Conoce a Nuestros Profesionales</h2>
                    <p className="text-lg text-center text-gray-600 max-w-2xl mx-auto mb-12">
                        Todos nuestros médicos están matriculados, certificados y listos para ayudarte con empatía y profesionalismo.
                    </p>
                    <div className="relative">
                        <div ref={carouselRef} className="flex overflow-x-auto space-x-8 pb-4 no-scrollbar snap-x snap-mandatory -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
                            {doctors.map(doctor => (
                                <div key={doctor.name} className="snap-center flex-shrink-0 w-80">
                                    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                                        <img src={`https://placehold.co/400x400/e0f2fe/0369a1?text=${doctor.img}`} alt={`Foto de ${doctor.name}`} className="w-full h-56 object-cover" />
                                        <div className="p-6">
                                            <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
                                            <p className="text-salud-primary-600 font-medium">{doctor.specialty}</p>
                                            <p className="text-gray-500 text-sm mt-2">Matrícula Nacional: {doctor.license}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button onClick={() => handleScroll('left')} className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 hidden md:block">
                            <i data-lucide="chevron-left" className="w-6 h-6 text-gray-700"></i>
                        </button>
                        <button onClick={() => handleScroll('right')} className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 hidden md:block">
                            <i data-lucide="chevron-right" className="w-6 h-6 text-gray-700"></i>
                        </button>
                    </div>
                    <div className="text-center mt-12">
                        <a href="#" onClick={handleLinkClick('equipo')} className="text-salud-primary-600 font-semibold text-lg hover:underline">
                            Ver todo el equipo médico
                        </a>
                    </div>
                </div>
            </section>
            
            {/* Testimonials */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Lo que dicen nuestros pacientes</h2>
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
                            <i data-lucide="quote" className="w-10 h-10 text-salud-primary-300 mb-4"></i>
                            <p className="text-lg text-gray-700 italic mb-6">
                                "El proceso fue mucho más fácil de lo que esperaba. Pude agendar un turno para mi hijo en minutos y la doctora fue increíblemente amable. 100% recomendado."
                            </p>
                            <p className="font-semibold text-gray-900">Laura M.</p>
                            <p className="text-gray-500">Paciente de Pediatría</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
                            <i data-lucide="quote" className="w-10 h-10 text-salud-primary-300 mb-4"></i>
                            <p className="text-lg text-gray-700 italic mb-6">
                                "Vivo en una zona rural y me toma horas ir al especialista. Con Salud Digital, pude hacer mi seguimiento de cardiología desde mi casa. Un servicio fundamental."
                            </p>
                            <p className="font-semibold text-gray-900">Jorge R.</p>
                            <p className="text-gray-500">Paciente de Cardiología</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
export default Home;