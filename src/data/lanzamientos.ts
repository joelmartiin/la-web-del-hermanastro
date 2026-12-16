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
