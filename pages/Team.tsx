
import React from 'react';

const doctors = [
    { name: 'Dra. Ana López', specialty: 'Medicina General', university: 'Universidad de Buenos Aires', experience: '10 años', license: '12345', img: 'Dra.+López' },
    { name: 'Dr. Carlos García', specialty: 'Cardiología', university: 'Universidad Nacional de Córdoba', experience: '15 años', license: '67890', img: 'Dr.+García' },
    { name: 'Lic. María Fernández', specialty: 'Psicología', university: 'Universidad Nacional de La Plata', experience: '8 años', license: '54321', img: 'Lic.+Fernández' },
    { name: 'Dr. Juan Martinez', specialty: 'Pediatría', university: 'Universidad Nacional de Rosario', experience: '12 años', license: '11223', img: 'Dr.+Martinez' },
    { name: 'Dra. Sofía Rodriguez', specialty: 'Dermatología', university: 'Universidad de Buenos Aires', experience: '7 años', license: '44556', img: 'Dra.+Rodriguez' },
    { name: 'Dr. Lucas Gomez', specialty: 'Endocrinología', university: 'Universidad Nacional de Cuyo', experience: '9 años', license: '77889', img: 'Dr.+Gomez' },
];

const TeamMemberCard: React.FC<{ doctor: typeof doctors[0] }> = ({ doctor }) => (
    <div className="bg-gray-50 p-6 rounded-lg text-center border border-gray-200 hover:shadow-xl transition-shadow transform hover:-translate-y-1">
        <img 
            src={`https://placehold.co/200x200/e0f2fe/0369a1?text=${doctor.img}`} 
            alt={`Foto de ${doctor.name}`} 
            className="w-32 h-32 rounded-full mx-auto mb-4 object-cover ring-4 ring-white shadow-md"
        />
        <h3 className="text-xl font-bold text-gray-900">{doctor.name}</h3>
        <p className="text-salud-primary-600 font-medium">{doctor.specialty}</p>
        <p className="text-gray-500 text-sm mt-2">{doctor.university}</p>
        <p className="text-gray-500 text-sm">{doctor.experience} de experiencia</p>
        <p className="text-gray-500 text-sm mt-2 pt-2 border-t border-gray-200 font-semibold">
            Matrícula Nacional: {doctor.license}
        </p>
    </div>
);


const Team: React.FC = () => {
    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl font-bold mb-4 text-center">Nuestro Equipo Médico</h1>
            <p className="text-lg mb-12 text-gray-600 text-center max-w-3xl mx-auto">
                Conoce a los profesionales dedicados a tu bienestar. Cada miembro de nuestro equipo está certificado y comprometido con brindarte la mejor atención médica posible.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {doctors.map(doc => <TeamMemberCard key={doc.license} doctor={doc} />)}
            </div>
        </div>
    );
};

export default Team;
