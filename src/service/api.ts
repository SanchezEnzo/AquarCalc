import { DOLAR_OFICIAL_URL } from '../constants/api'
import { Dolar } from '../types'

export async function getDolarData() {
	try {
		const data = await fetch(DOLAR_OFICIAL_URL)
		if (!data.ok) throw new Error('Error fetching dolar data')
		const dolarData: Dolar = await data.json()

		return dolarData
	} catch (error) {
		throw new Error('Error fetching dolar data')
	}
}
