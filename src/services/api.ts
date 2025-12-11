import { User } from '../types/User';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

const PT_NAMES = [
    "Ana Silva", "Carlos Oliveira", "Beatriz Santos", "Daniel Souza",
    "Eduardo Lima", "Fernanda Costa", "Gabriel Pereira", "Helena Rodrigues",
    "Igor Alves", "Julia Ferreira"
];

const PT_CATCHPHRASES = [
    "Inovação centrada no cliente",
    "Soluções proativas e eficientes",
    "Tecnologia de ponta para o dia a dia",
    "Sinergia total com o usuário",
    "Qualidade e compromisso",
    "Estratégias escaláveis",
    "Visão de futuro",
    "Simplicidade e performance",
    "Conectando pessoas e negócios",
    "Resultados que transformam"
];

const PT_COMPANIES = [
    "TecnoSul", "InovaBr", "Santos & Filhos", "Futuro Digital",
    "Lima Soluções", "Costa Tech", "Pereira Logística", "Rodrigues Consultoria",
    "Alves Design", "Ferreira Soft"
];

export const fetchUsers = async (): Promise<User[]> => {
    try {
        const response = await fetch(`${BASE_URL}/users`);
        if (!response.ok) {
            throw new Error(`Network response was not ok: ${response.status}`);
        }
        const data: User[] = await response.json();

        // Map to Portuguese data
        const localizedData = data.map((user, index) => ({
            ...user,
            name: PT_NAMES[index % PT_NAMES.length] || user.name,
            company: {
                ...user.company,
                name: PT_COMPANIES[index % PT_COMPANIES.length] || user.company.name,
                catchPhrase: PT_CATCHPHRASES[index % PT_CATCHPHRASES.length] || user.company.catchPhrase
            }
        }));

        return localizedData;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};
