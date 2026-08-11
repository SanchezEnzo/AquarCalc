import { useState } from "react"
import Armani from "../pages/Armani"
import Donald from "../pages/Donald"
import Bernabeu from "../pages/Bernabeu"
import useDolar from "../hooks/useDolar"

const tabs = ["Armani, Bernabeu, Donald"]

export default function CalculatorApp () {
	const {dolarValue} = useDolar()
	const [currentTab, setCurrentTab] = useState(tabs[0])

	return (
		<>
			{currentTab == tabs[0] && <Armani dolarValue={dolarValue} />}
			{currentTab == tabs[1] && <Bernabeu/>}
			{currentTab == tabs[2] && <Donald/>}
		</>
	)
}