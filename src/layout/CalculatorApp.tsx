import { useState } from "react"
import Armani from "../pages/Armani"
import Donald from "../pages/Donald"
import Bernabeu from "../pages/Bernabeu"
import Button from "../components/ui/Button"

const tabs = ["Armani", "Bernabeu", "Donald"]
export type TabType = 0 | 1 | 2

export default function CalculatorApp () {
	const [currentTab, setCurrentTab] = useState(tabs[0])

	const handleCurrentTab = (numTab: TabType) => {
		setCurrentTab(tabs[numTab])
	}

	return (
		<>
			<div
				role='tablist'
				className='w-full h-15 min-h-15 relative top-5 opacity-bg shadow-custom panel-premium grid grid-cols-3 divide-x divide-dashed divide-line py-1'
			>
				<div
					className='flex items-center justify-center w-full h-full'
					role='tab'
				>
					<Button
						variant='tab'
						size='md'
						className={`w-full h-full bg-transparent mx-1 rounded-r-none ${currentTab === tabs[0] ? 'text-accent' : ''}`}
						onClick={() => handleCurrentTab(0)}
					>
						Armani
					</Button>
				</div>

				<div
					className='flex items-center justify-center w-full h-full'
					role='tab'
				>
					<Button
						variant='tab'
						size='md'
						className={`w-full h-full bg-transparent mx-1 rounded-none ${currentTab === tabs[1] ? 'text-accent' : ''}`}
						onClick={() => handleCurrentTab(1)}
					>
						Bernabeu
					</Button>
				</div>

				<div
					className='flex items-center justify-center w-full h-full'
					role='tab'
				>
					<Button
						variant='tab'
						size='md'
						className={`w-full h-full bg-transparent mx-1 rounded-l-none ${currentTab === tabs[2] ? 'text-accent' : ''}`}
						onClick={() => handleCurrentTab(2)}
					>
						Donald
					</Button>
				</div>
			</div>
			{/* <Button variant="secondary" size="md" className="shadow-premium max-h-12">Armani</Button> */}
			{currentTab == tabs[0] && <Armani />}
			{currentTab == tabs[1] && <Bernabeu />}
			{currentTab == tabs[2] && <Donald />}
		</>
	)
}