import { ComponentProps, ReactNode } from 'react'
import { cn } from '../../lib/utils'

type ButtonVariant = 'primary' | 'secondary' | 'tab'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ComponentProps<'button'> {
	children?: ReactNode
	size?: ButtonSize
	isLoading?: boolean
	variant?: ButtonVariant
}

const variantStyle: Record<ButtonVariant, string> = {
	primary: 'bg-accent text-panel-hi',
	secondary: 'text-accent',
	tab: 'text-ink-dim hover:text-accent',
}

const buttonStyle: Record<ButtonSize, string> = {
	sm: 'px-3 py-1.5 text-sm',
	md: 'px-4 py-2 text-md',
	lg: 'py-5 py-2.5 text-lg',
}

export default function Button({
	children,
	size = 'md',
	isLoading = false,
	variant = 'primary',
	ref,
	disabled = false,
	className = '',
	...props
}: ButtonProps) {
	return (
		<button
			ref={ref}
			disabled={isLoading || disabled}
			type='button'
			className={cn(
				'inline-flex items-center justify-center cursor-pointer  disabled:cursor-not-allowed disabled:pointer-events-none rounded-lg transition',
				variantStyle[variant],
				buttonStyle[size],
				className,
			)}
			{...props}
		>
			{isLoading ? <p>Cargando...</p> : children}
		</button>
	)
}
