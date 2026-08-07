import { useState } from "react"
import Armani from "../pages/Armani"
import Donald from "../pages/Donald"
import Bernabeu from "../pages/Bernabeu"

const tabs = ["Armani, Bernabeu, Donald"]

export default function CalculatorApp () {

	const [currentTab, setCurrentTab] = useState(tabs[0])

	return (
		<>
			{currentTab == tabs[0] && <Armani/>}
			{currentTab == tabs[1] && <Bernabeu/>}
			{currentTab == tabs[2] && <Donald/>}
		</>
	)
}