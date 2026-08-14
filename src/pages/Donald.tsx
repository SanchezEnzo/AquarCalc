import Button from "../components/ui/Button"
import { lastUpdateTune } from "../lib/tunning"
import { useDolarStore } from "../store/dolar"

export default function Donald () {
	const updateDolar = useDolarStore((state) => state.updateDolarValue)
	const dolarData = useDolarStore((state) => state.dolarValue)

	const { date, time } = lastUpdateTune(dolarData.fechaActualizacion)

	return (
		<section className='flex flex-col items-center gap-20 h-full justify-center'>
			<h1 className='text-ink-dim text-5xl'>Dolar {dolarData.casa}</h1>
			<div className='flex flex-col items-center gap-1'>
				<h2 className='text-3xl text-accent'>
					{dolarData.moneda} {dolarData.venta}
				</h2>
				<small className='text-ink-faint'>
					Last update: {date} - {time}
				</small>
			</div>
			<Button variant='primary' className='font-semibold' onClick={updateDolar}>
				Update
			</Button>
		</section>
	)
}