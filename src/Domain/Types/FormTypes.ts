export interface FormInputProps {
  label: string
  name?: string
  placeholder?: string
  type?: string
  maxLength?: number
  value?: string
  onChange?: (value: string) => void
  error?: string
  disabled?: boolean
}

export interface FormTextareaProps {
  label: string
  placeholder?: string
  rows?: number
  value?: string
  onChange?: (value: string) => void
  error?: string
  disabled?: boolean
}