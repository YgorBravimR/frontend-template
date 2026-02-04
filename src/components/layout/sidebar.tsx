"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
	LayoutDashboard,
	Calendar,
	History,
	BarChart3,
	Settings,
	Timer,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./theme-toggle"

interface NavItem {
	href: string
	label: string
	icon: React.ReactNode
}

const navItems: NavItem[] = [
	{ href: "/", label: "Dashboard", icon: <LayoutDashboard className="h-5 w-5" /> },
	{ href: "/week", label: "Week View", icon: <Calendar className="h-5 w-5" /> },
	{ href: "/history", label: "History", icon: <History className="h-5 w-5" /> },
	{ href: "/insights", label: "Insights", icon: <BarChart3 className="h-5 w-5" /> },
	{ href: "/settings", label: "Settings", icon: <Settings className="h-5 w-5" /> },
]

const Sidebar = () => {
	const pathname = usePathname()

	return (
		<aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 border-r border-bg-300 bg-bg-100 lg:block">
			<div className="flex h-full flex-col">
				{/* Logo */}
				<div className="flex h-16 items-center border-b border-bg-300 px-6">
					<Link href="/" className="flex items-center gap-2">
						<Timer className="h-8 w-8 text-acc-100" />
						<span className="text-xl font-semibold text-txt-100">TimeTrack</span>
					</Link>
				</div>

				{/* Navigation */}
				<nav className="flex-1 space-y-1 px-3 py-4">
					{navItems.map((item) => {
						const isActive = pathname === item.href
						return (
							<Link
								key={item.href}
								href={item.href}
								className={cn(
									"flex items-center gap-3 rounded-[var(--radius)] px-3 py-2.5 text-sm font-medium transition-colors",
									isActive
										? "bg-acc-100/10 text-acc-100"
										: "text-txt-200 hover:bg-bg-200 hover:text-txt-100"
								)}
								aria-current={isActive ? "page" : undefined}
							>
								{item.icon}
								{item.label}
							</Link>
						)
					})}
				</nav>

				{/* Footer with theme toggle */}
				<div className="border-t border-bg-300 p-3">
					<ThemeToggle />
				</div>
			</div>
		</aside>
	)
}

export { Sidebar }
