import type { NextConfig } from "next"

const nextConfig: NextConfig = {
	experimental: {
		// Optimize package imports for better tree-shaking and faster dev boot
		optimizePackageImports: ["recharts", "lucide-react"],
	},
}

export default nextConfig
