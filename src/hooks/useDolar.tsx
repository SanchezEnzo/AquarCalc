import { useEffect, useState } from "react"
import { getDolarData } from "../service/api"

export default function useDolar () {
	const [dolarValue, setDolarValue] = useState(0)
	
		useEffect(() => {
			(async function getNewDolar() {
				try {
					const newDolar = await getDolarData()
					setDolarValue(newDolar.venta)
				}
				catch (err) {
					throw new Error("Error fetching dolar data")
				}
			})()
		}, [])
	
	return {dolarValue}
}