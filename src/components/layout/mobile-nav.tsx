"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
	LayoutDashboard,
	Calendar,
	History,
	BarChart3,
	Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
	href: string
	label: string
	icon: React.ReactNode
}

const navItems: NavItem[] = [
	{ href: "/", label: "Home", icon: <LayoutDashboard className="h-5 w-5" /> },
	{ href: "/week", label: "Week", icon: <Calendar className="h-5 w-5" /> },
	{ href: "/history", label: "History", icon: <History className="h-5 w-5" /> },
	{ href: "/insights", label: "Insights", icon: <BarChart3 className="h-5 w-5" /> },
	{ href: "/settings", label: "Settings", icon: <Settings className="h-5 w-5" /> },
]

const MobileNav = () => {
	const pathname = usePathname()

	return (
		<nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-bg-300 bg-bg-100 lg:hidden">
			<div className="flex items-center justify-around">
				{navItems.map((item) => {
					const isActive = pathname === item.href
					return (
						<Link
							key={item.href}
							href={item.href}
							className={cn(
								"flex flex-1 flex-col items-center gap-1 py-3 text-xs transition-colors",
								isActive ? "text-acc-100" : "text-txt-300 hover:text-txt-200"
							)}
							aria-current={isActive ? "page" : undefined}
						>
							{item.icon}
							<span>{item.label}</span>
						</Link>
					)
				})}
			</div>
		</nav>
	)
}

export { MobileNav }
