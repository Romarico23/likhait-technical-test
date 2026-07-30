import React, { useState } from "react"
import { TextField, Button } from "../vibes"
import { CategoryFormData } from "../types"

interface AddCategoryFormProps {
	onSubmit: (data: CategoryFormData) => Promise<void>
	onCancel: () => void
}

export function AddCategoryForm({ onSubmit, onCancel }: AddCategoryFormProps) {
	const [formData, setFormData] = useState<CategoryFormData>({
		name: "",
		emoji: "",
	})

	const [errors, setErrors] = useState({
		name: "",
		emoji: "",
	})

	const [isSubmitting, setIsSubmitting] = useState(false)

	const handleChange = (field: keyof CategoryFormData, value: string) => {
		setFormData((prev) => ({
			...prev,
			[field]: value,
		}))

		setErrors((prev) => ({
			...prev,
			[field]: "",
		}))
	}

	const validate = () => {
		const newErrors = {
			name: "",
			emoji: "",
		}

		if (!formData.name.trim()) {
			newErrors.name = "Category name is required"
		}

		if (!formData.emoji.trim()) {
			newErrors.emoji = "Emoji is required"
		}

		setErrors(newErrors)

		return !newErrors.name && !newErrors.emoji
	}

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault()

		if (!validate()) return

		try {
			setIsSubmitting(true)
			await onSubmit(formData)
		} finally {
			setIsSubmitting(false)
		}
	}

	const formStyle: React.CSSProperties = {
		display: "flex",
		flexDirection: "column",
		gap: "1rem",
	}

	const buttonGroupStyle: React.CSSProperties = {
		display: "flex",
		gap: "0.5rem",
		marginTop: "0.5rem",
	}

	return (
		<form onSubmit={handleSubmit} style={formStyle}>
			<TextField
				label="Category Name"
				type="text"
				placeholder="e.g. Groceries"
				value={formData.name}
				onChange={(e) => handleChange("name", e.target.value)}
				error={errors.name}
				fullWidth
				required
			/>

			<TextField
				label="Emoji"
				type="text"
				placeholder="🍔"
				value={formData.emoji}
				onChange={(e) => handleChange("emoji", e.target.value)}
				error={errors.emoji}
				fullWidth
				required
			/>

			<div style={buttonGroupStyle}>
				<Button
					type="submit"
					variant="primary"
					disabled={isSubmitting}
					fullWidth
				>
					{isSubmitting ? "Creating..." : "Create Category"}
				</Button>

				<Button
					type="button"
					variant="secondary"
					onClick={onCancel}
					disabled={isSubmitting}
				>
					Cancel
				</Button>
			</div>
		</form>
	)
}
