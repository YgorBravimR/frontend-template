"use client"

import { forwardRef } from "react"
import { cn } from "@/lib/utils"

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
	value?: number
	max?: number
	indicatorClassName?: string
}

const Progress = forwardRef<HTMLDivElement, ProgressProps>(
	({ className, value = 0, max = 100, indicatorClassName, ...props }, ref) => {
		const percentage = Math.min(Math.max((value / max) * 100, 0), 100)

		return (
			<div
				ref={ref}
				role="progressbar"
				aria-valuenow={value}
				aria-valuemin={0}
				aria-valuemax={max}
				className={cn(
					"relative h-4 w-full overflow-hidden rounded-full bg-bg-300",
					className
				)}
				{...props}
			>
				<div
					className={cn(
						"h-full transition-all duration-300 ease-in-out bg-acc-100",
						indicatorClassName
					)}
					style={{ width: `${percentage}%` }}
				/>
			</div>
		)
	}
)
Progress.displayName = "Progress"

export { Progress }
export type { ProgressProps }
