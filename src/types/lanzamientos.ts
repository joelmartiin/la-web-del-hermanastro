export type Lanzamiento = {
    slug: string;
    titulo: string;
    tipo: 'Disco' | 'Sencillo';
    fecha: string;
    duracion: string;
    portada: string;
    descripcion: string;
    temas: string[];
};

// export const lanzamientos: Lanzamiento[] = [
//   {
//     slug: 'el-hermanastro',
//     titulo: 'El Hermanastro',
//     tipo: 'Disco',
//     fecha: '2024',
//     duracion: '38 min',
//     portada: '/artista-portada.webp',
//     descripcion:
//       'El primer disco de El Hermanastro reúne canciones de raíz pop, guitarras cercanas y una mirada personal sobre crecer y volver a empezar.',
//     temas: ['Intro', 'Otra vez', 'La habitación', 'Domingo', 'Volver'],
//   },
//   {
//     slug: 'otra-vez',
//     titulo: 'Otra vez',
//     tipo: 'Sencillo',
//     fecha: '2024',
//     duracion: '3:42',
//     portada: '/artista-portada.webp',
//     descripcion:
//       'Un sencillo luminoso sobre reconocer los ciclos y decidir cuándo merece la pena intentarlo una vez más.',
//     temas: ['Otra vez'],
//   },
//   {
//     slug: 'domingo',
//     titulo: 'Domingo',
//     tipo: 'Sencillo',
//     fecha: '2023',
//     duracion: '3:18',
//     portada: '/artista-portada.webp',
//     descripcion:
//       'Una canción íntima y sencilla, escrita para esos días tranquilos que también cuentan una historia.',
//     temas: ['Domingo'],
//   },
// ];