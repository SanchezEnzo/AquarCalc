import CalculatorApp from "./CalculatorApp";

export function AppLayout () {
	return (
		<main className='h-screen max-h-80 max-w-80 w-full flex flex-col items-center justify-start grid-bg bg-surface px-5'>
			<CalculatorApp />
		</main>
	)
}
