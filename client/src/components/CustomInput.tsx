import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { LucideIcon } from "lucide-react"

interface Props extends React.ComponentPropsWithRef<"input"> {
  icon: LucideIcon
  label: string
  type: string
  placeholder: string
  className?: string
  id: string
}
const CustomInput = ({
  icon: Icon,
  label,
  placeholder,
  className,
  type,
  id,
  ...props
}: Props) => {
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
          id={id}
          type={type}
          placeholder={placeholder}
          {...props}
          className={`${className} placeholder:text-md xl:text-md border-neutral-200 bg-white pl-7 text-xs placeholder:text-sm md:text-sm dark:border-neutral-800 dark:bg-neutral-900`}
        />
        <Icon className="absolute top-2.25 left-1.5 text-gray-300" size={18} />
      </div>
    </div>
  )
}

export default CustomInput
