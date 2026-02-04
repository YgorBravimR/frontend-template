"use client"

import { Menu, Bell, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface HeaderProps {
	onMenuClick?: () => void
	userName?: string
}

const Header = ({ onMenuClick, userName = "User" }: HeaderProps) => {
	return (
		<header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-bg-300 bg-bg-100 px-4 lg:px-6">
			{/* Mobile menu button */}
			<Button
				variant="ghost"
				size="icon"
				className="lg:hidden"
				onClick={onMenuClick}
				aria-label="Open menu"
			>
				<Menu className="h-5 w-5" />
			</Button>

			{/* Page title placeholder - can be made dynamic */}
			<div className="flex-1 lg:hidden" />

			{/* Right side actions */}
			<div className="flex items-center gap-2">
				{/* Notifications */}
				<Button variant="ghost" size="icon" aria-label="View notifications">
					<Bell className="h-5 w-5 text-txt-200" />
				</Button>

				{/* User menu */}
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button
							variant="ghost"
							size="icon"
							className="rounded-full"
							aria-label="User menu"
						>
							<User className="h-5 w-5 text-txt-200" />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end" className="w-56">
						<DropdownMenuLabel className="font-normal">
							<div className="flex flex-col space-y-1">
								<p className="text-sm font-medium text-txt-100">{userName}</p>
								<p className="text-xs text-txt-300">Manage your account</p>
							</div>
						</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuItem>
							<a href="/settings" className="w-full">
								Settings
							</a>
						</DropdownMenuItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem className="text-fb-error">Sign out</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</header>
	)
}

export { Header }
