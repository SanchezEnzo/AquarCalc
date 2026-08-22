import { create } from 'zustand'
import { getDolarData } from '../service/api'
import { type Dolar } from '../types'
import { persist } from 'zustand/middleware'

interface DolarInt {
	dolarValue: Dolar
	isLoading: boolean
	updateDolarValue: () => void
}

export const useDolarStore = create<DolarInt>()(
	persist(
		set => ({
			dolarValue: {} as Dolar,
			isLoading: false,
			updateDolarValue: async () => {
				set({ isLoading: true })
				try {
					const newDolar = await getDolarData()
					set(() => ({ dolarValue: newDolar }))
				} catch (error) {
					throw new Error('Error al obtener datos del dólar')
				} finally {
					set({ isLoading: false })
				}
			},
		}),
		{
			name: 'dolar-data',
			onRehydrateStorage: () => state => {
				// Se ejecuta cuando termina de leer localStorage
				state?.updateDolarValue()
			},
		},
	),
)
