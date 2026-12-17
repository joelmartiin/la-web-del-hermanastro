import type { Concierto } from '../types/conciertos';

/** Fecha de hoy en Madrid con formato AAAA-MM-DD, comparable con `Concierto.fecha`. */
export function hoyEnMadrid(): string {
	return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
}

/** Conciertos de hoy en adelante, del más cercano al más lejano. */
export function conciertosProximos(conciertos: Concierto[], hoy = hoyEnMadrid()): Concierto[] {
	return conciertos
		.filter((concierto) => concierto.fecha >= hoy)
		.sort((a, b) => a.fecha.localeCompare(b.fecha));
}

/** Conciertos ya celebrados, del más reciente al más antiguo. */
export function conciertosAnteriores(conciertos: Concierto[], hoy = hoyEnMadrid()): Concierto[] {
	return conciertos
		.filter((concierto) => concierto.fecha < hoy)
		.sort((a, b) => b.fecha.localeCompare(a.fecha));
}

/** Agrupa conciertos por año, conservando el orden recibido. */
export function agruparPorAnio(conciertos: Concierto[]): [string, Concierto[]][] {
	const grupos = new Map<string, Concierto[]>();
	for (const concierto of conciertos) {
		const anio = concierto.fecha.slice(0, 4);
		grupos.set(anio, [...(grupos.get(anio) ?? []), concierto]);
	}
	return [...grupos.entries()];
}

export function formatearFecha(fecha: string): string {
	return new Date(fecha).toLocaleDateString('es-ES', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	});
}