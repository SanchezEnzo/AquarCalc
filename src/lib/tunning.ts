/**
 * Convierte el formato de la última actualización que lanza la api en una fecha y hora más entendible.
 * 
 * @param lastUpdate - Tiempo de actualización en formato ddmmaaaaThhmmss.000z
 * @returns - Un objeto dividido en date (fecha) y time (hora)
 */
export const lastUpdateTune = (lastUpdate: string) => {
	const lastUpdateSplited = lastUpdate?.split('T')
	console.log('La info que se trae es esta', lastUpdateSplited)
	const timeSplited = lastUpdateSplited[1]?.split('.')

	return { date: lastUpdateSplited[0], time: timeSplited[0] }
}
