import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { LucideIcon } from "lucide-react"
import { forwardRef, type InputHTMLAttributes } from "react"
import type { FieldError } from "react-hook-form"

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  icon: LucideIcon
  label: string
  type: string
  placeholder: string
  className?: string
  id: string
  error: FieldError | undefined
}
const FormInput = forwardRef<HTMLInputElement, Props>(
  (
    { icon: Icon, label, error, type, placeholder, className, id, ...props },
    ref
  ) => {
    return (
      <div className="space-y-2">
        <Label
          htmlFor={id}
          className="text-xs text-neutral-900 lg:text-sm dark:text-neutral-200"
        >
          {label}
        </Label>
        <div className="relative">
          <Input
            ref={ref}
            id={id}
            type={type}
            placeholder={placeholder}
            {...props}
            className={`${className} placeholder:text-md xl:text-md border-neutral-200 bg-white pl-7 text-xs placeholder:text-sm md:text-sm dark:border-neutral-800 dark:bg-neutral-900`}
          />
          <Icon
            className="absolute top-2.25 left-1.5 text-gray-300"
            size={18}
          />
        </div>
        {error?.message && <p className="text-red-700">{error.message}</p>}
      </div>
    )
  }
)

FormInput.displayName = "FormInput"

export default FormInput
