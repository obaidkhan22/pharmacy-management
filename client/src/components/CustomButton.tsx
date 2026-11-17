import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"
import { Spinner } from "./ui/spinner"
import type { ReactNode } from "react"

interface Props {
  icon: LucideIcon
  label: string | ReactNode
  className?: string
  disabled?: boolean
}

const CustomButton = ({ icon: Icon, label, className, disabled }: Props) => {
  return (
    <Button
      disabled={disabled}
      type="submit"
      className={`w-full cursor-pointer bg-neutral-900 text-xs text-neutral-50 hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-900 dark:hover:bg-neutral-200 ${className}`}
    >
      {label}
    </Button>
  )
}

export default CustomButton
