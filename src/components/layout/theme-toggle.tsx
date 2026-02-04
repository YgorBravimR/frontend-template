"use client"

import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

const ThemeToggle = () => {
	const { theme, setTheme } = useTheme()

	const handleToggle = () => {
		setTheme(theme === "dark" ? "light" : "dark")
	}

	return (
		<Button
			variant="ghost"
			size="sm"
			onClick={handleToggle}
			className="w-full justify-start gap-3"
			aria-label="Toggle theme"
		>
			<Sun className="h-5 w-5 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
			<Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
			<span className="dark:hidden">Light Mode</span>
			<span className="hidden dark:inline">Dark Mode</span>
		</Button>
	)
}

export { ThemeToggle }
