"use client"

import { createContext, useContext, useState, useCallback } from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface Toast {
	id: string
	title: string
	description?: string
	variant?: "default" | "success" | "error" | "warning"
	duration?: number
}

interface ToastContextValue {
	toasts: Toast[]
	addToast: (toast: Omit<Toast, "id">) => void
	removeToast: (id: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

const useToast = (): ToastContextValue => {
	const context = useContext(ToastContext)
	if (!context) {
		throw new Error("useToast must be used within a ToastProvider")
	}
	return context
}

interface ToastProviderProps {
	children: React.ReactNode
}

const ToastProvider = ({ children }: ToastProviderProps) => {
	const [toasts, setToasts] = useState<Toast[]>([])

	const addToast = useCallback((toast: Omit<Toast, "id">) => {
		const id = crypto.randomUUID()
		const newToast = { ...toast, id }
		setToasts((prev) => [...prev, newToast])

		const duration = toast.duration ?? 5000
		setTimeout(() => {
			setToasts((prev) => prev.filter((t) => t.id !== id))
		}, duration)
	}, [])

	const removeToast = useCallback((id: string) => {
		setToasts((prev) => prev.filter((t) => t.id !== id))
	}, [])

	return (
		<ToastContext.Provider value={{ toasts, addToast, removeToast }}>
			{children}
			<ToastContainer toasts={toasts} removeToast={removeToast} />
		</ToastContext.Provider>
	)
}

interface ToastContainerProps {
	toasts: Toast[]
	removeToast: (id: string) => void
}

const ToastContainer = ({ toasts, removeToast }: ToastContainerProps) => {
	if (toasts.length === 0) return null

	return (
		<div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
			{toasts.map((toast) => (
				<ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
			))}
		</div>
	)
}

interface ToastItemProps {
	toast: Toast
	onClose: () => void
}

const ToastItem = ({ toast, onClose }: ToastItemProps) => {
	const variantStyles = {
		default: "border-bg-300 bg-bg-200",
		success: "border-acc-300 bg-acc-300/10",
		error: "border-fb-error bg-fb-error/10",
		warning: "border-warning bg-warning/10",
	}

	return (
		<div
			role="alert"
			className={cn(
				"pointer-events-auto w-80 rounded-[var(--radius)] border p-4 shadow-lg transition-all animate-in slide-in-from-right-full",
				variantStyles[toast.variant ?? "default"]
			)}
		>
			<div className="flex items-start gap-3">
				<div className="flex-1">
					<p className="text-sm font-semibold text-txt-100">{toast.title}</p>
					{toast.description && (
						<p className="mt-1 text-sm text-txt-200">{toast.description}</p>
					)}
				</div>
				<button
					type="button"
					onClick={onClose}
					className="text-txt-200 hover:text-txt-100 transition-colors"
					aria-label="Close notification"
				>
					<X className="h-4 w-4" />
				</button>
			</div>
		</div>
	)
}

export { ToastProvider, useToast }
export type { Toast }
