"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"

interface ThemeProviderProps {
	children: React.ReactNode
	attribute?: "class" | "data-theme"
	defaultTheme?: string
	enableSystem?: boolean
	disableTransitionOnChange?: boolean
}

const ThemeProvider = ({
	children,
	attribute = "data-theme",
	defaultTheme = "dark",
	enableSystem = false,
	disableTransitionOnChange = false,
}: ThemeProviderProps) => {
	return (
		<NextThemesProvider
			attribute={attribute}
			defaultTheme={defaultTheme}
			enableSystem={enableSystem}
			disableTransitionOnChange={disableTransitionOnChange}
		>
			{children}
		</NextThemesProvider>
	)
}

export { ThemeProvider }
