import CalculatorApp from "./CalculatorApp";

export function AppLoyout () {
	return (
		<main className='h-screen max-h-128 max-w-lg w-full flex flex-col items-center justify-start grid-bg bg-surface px-5'>
			<CalculatorApp />
		</main>
	)
}
