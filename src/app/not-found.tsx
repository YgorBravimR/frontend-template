import Link from "next/link"

const NotFound = () => {
	return (
		<div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
			<h1 className="text-4xl font-bold text-txt-100">404</h1>
			<p className="text-lg text-txt-200">Page not found</p>
			<Link
				href="/"
				className="rounded-[var(--radius)] bg-acc-100 px-4 py-2 text-sm font-medium text-bg-100 transition-colors hover:bg-brand-400"
			>
				Go back home
			</Link>
		</div>
	)
}

export default NotFound
