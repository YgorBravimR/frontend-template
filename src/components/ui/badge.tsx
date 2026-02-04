import { cva } from "class-variance-authority"
import { cn } from "@/lib/utils"
import type { VariantProps } from "class-variance-authority"

const badgeVariants = cva(
	"inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-acc-100 focus:ring-offset-2",
	{
		variants: {
			variant: {
				default: "border-transparent bg-acc-100 text-bg-100",
				secondary: "border-transparent bg-bg-300 text-txt-100",
				destructive: "border-transparent bg-fb-error text-txt-100",
				outline: "border-bg-300 text-txt-100",
				success: "border-transparent bg-acc-300 text-bg-100",
				warning: "border-transparent bg-warning text-bg-100",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
)

interface BadgeProps
	extends React.HTMLAttributes<HTMLDivElement>,
		VariantProps<typeof badgeVariants> {}

const Badge = ({ className, variant, ...props }: BadgeProps) => {
	return (
		<div className={cn(badgeVariants({ variant }), className)} {...props} />
	)
}

export { Badge, badgeVariants }
export type { BadgeProps }
