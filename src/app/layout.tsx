import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider, ToastProvider } from "@/components/providers"

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
})

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
})

export const metadata: Metadata = {
	title: "TimeTrack - Weekly Time Tracker",
	description: "Track your work hours and monitor activities with ease",
	icons: {
		icon: "/favicon.ico",
	},
}

interface RootLayoutProps {
	children: React.ReactNode
}

const RootLayout = ({ children }: RootLayoutProps) => {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<ThemeProvider
					attribute="data-theme"
					defaultTheme="dark"
					enableSystem={false}
					disableTransitionOnChange={false}
				>
					<ToastProvider>
						<div className="min-h-screen bg-bg-100">{children}</div>
					</ToastProvider>
				</ThemeProvider>
			</body>
		</html>
	)
}

export default RootLayout
