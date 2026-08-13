import useDolar from "../hooks/useDolar"

export default function Armani () {
	const {dolarValue} = useDolar()
	return (
		<div className="flex flex-col items-center">
			<span>{dolarValue}</span>
			<small>Last update: 15:30</small>
		</div>
	)
}