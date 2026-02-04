"use client"

import { useState } from "react"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { MobileNav } from "./mobile-nav"
import { cn } from "@/lib/utils"

interface MainLayoutProps {
	children: React.ReactNode
	userName?: string
}

const MainLayout = ({ children, userName }: MainLayoutProps) => {
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

	const handleMenuClick = () => {
		setIsMobileMenuOpen(!isMobileMenuOpen)
	}

	return (
		<div className="min-h-screen bg-bg-100">
			{/* Sidebar - desktop only */}
			<Sidebar />

			{/* Mobile sidebar overlay */}
			{isMobileMenuOpen && (
				<>
					<div
						className="fixed inset-0 z-40 bg-bg-100/80 backdrop-blur-sm lg:hidden"
						onClick={() => setIsMobileMenuOpen(false)}
						onKeyDown={(e) => e.key === "Escape" && setIsMobileMenuOpen(false)}
						role="button"
						tabIndex={0}
						aria-label="Close menu"
					/>
					<aside className="fixed left-0 top-0 z-50 h-screen w-64 border-r border-bg-300 bg-bg-100 lg:hidden">
						<Sidebar />
					</aside>
				</>
			)}

			{/* Main content area */}
			<div className="lg:pl-64">
				<Header onMenuClick={handleMenuClick} userName={userName} />

				<main className="min-h-[calc(100vh-4rem)] pb-20 lg:pb-0">
					<div className="container mx-auto max-w-7xl px-4 py-6 lg:px-6">
						{children}
					</div>
				</main>
			</div>

			{/* Mobile navigation */}
			<MobileNav />
		</div>
	)
}

export { MainLayout }
