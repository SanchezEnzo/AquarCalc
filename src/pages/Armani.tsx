import { ChangeEvent, FormEvent, useState } from 'react'
import { ARMANI_DISCOUNT, IVA } from '../constants/calculatorConstants'
import { useDolarStore } from '../store/dolar'
const regex = /^(\d+(,\d{1,2})?)?$/

export default function Armani() {
	const {venta: dolarPrice} = useDolarStore(state => state.dolarValue)
	const [priceBase, setPriceBase] = useState("")

	const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
		const query = e.target.value
		if (!regex.test(query)) return
		
		setPriceBase(query)
	}

	const handleForm = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault()
	}

const resultPriceNumber = Number(priceBase) * IVA * ARMANI_DISCOUNT * dolarPrice

const resultPriceFormatted = resultPriceNumber.toLocaleString('es-AR', {
	minimumFractionDigits: 0,
	maximumFractionDigits: 2,
})

	return (
		<section className='flex flex-col h-full justify-center items-center gap-10'>
			<form onSubmit={handleForm} className='text-ink-dim text-xl'>
				<label className='flex gap-2 items-center'>
					Calcular:
					<input
						type='text'
						className=' w-30 h-10 text-center bg-surface rounded-xl focus:outline-none '
						value={priceBase}
						onChange={handleInput}
					/>
				</label>
			</form>
			<p
				className={`text-ink text-3xl transition-opacity ${
					resultPriceNumber === 0
						? 'opacity-0 duration-0'
						: 'opacity-100 duration-300'
				}`}
			>
				$ {resultPriceFormatted}
			</p>
		</section>
	)
}
