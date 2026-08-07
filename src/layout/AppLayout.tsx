import CalculatorApp from "./CalculatorApp";

export function AppLoyout () {
	return (
		<main className='h-screen w-full flex items-center justify-center bg-(--background-color) text-(--text-color)'>
			<CalculatorApp />
		</main>
	)
}