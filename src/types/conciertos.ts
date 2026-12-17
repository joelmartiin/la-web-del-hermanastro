export interface MaterialConcierto {
	/** Tipo de material: fotografías, vídeo, audio, crónica… */
	tipo: 'foto' | 'video' | 'audio' | 'cronica';
	titulo: string;
	url: string;
	/** Autoría o licencia: solo se publica material autorizado. */
	credito: string;
}

export interface Concierto {
	fecha: string;
	lugar: string;
	localidad: string;
	ficticio: boolean;
	/** Material autorizado del concierto (solo tiene sentido en conciertos ya celebrados). */
	material?: MaterialConcierto[];
}

/**
 * Lista única de conciertos. La agenda (próximos) y el archivo (anteriores)
 * leen de aquí y se separan por fecha con las funciones de src/lib/conciertos.ts,
 * así un concierto pasa solo de la agenda al archivo cuando se celebra.
 */
// export const conciertos: Concierto[] = [
// 	{
// 		fecha: '2027-03-13',
// 		lugar: 'Teatro del Ejemplo',
// 		localidad: 'Girona',
// 		ficticio: true,
// 	},
// 	{
// 		fecha: '2027-01-23',
// 		lugar: 'Sala Inventada',
// 		localidad: 'Barcelona',
// 		ficticio: true,
// 	},
// 	{
// 		fecha: '2027-05-29',
// 		lugar: 'Auditorio Imaginario',
// 		localidad: 'Tarragona',
// 		ficticio: true,
// 	},
// 	{
// 		fecha: '2026-11-07',
// 		lugar: 'Café Teatro de Muestra',
// 		localidad: 'Sabadell',
// 		ficticio: true,
// 		material: [
// 			{
// 				tipo: 'foto',
// 				titulo: 'Ilustración del concierto',
// 				url: '/escenario.svg',
// 				credito: 'Ilustración SVG original creada para este proyecto. Sin derechos de terceros.',
// 			},
// 		],
// 	},
// 	{
// 		fecha: '2026-06-20',
// 		lugar: 'Fiesta Mayor de Prueba',
// 		localidad: 'Terrassa',
// 		ficticio: true,
// 	},
// 	{
// 		fecha: '2025-12-13',
// 		lugar: 'Micro abierto Ficticio',
// 		localidad: 'Barcelona',
// 		ficticio: true,
// 	},
// ];