import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"

interface Props {
  icon: LucideIcon
  label: string
  className?: string
}

const CustomButton = ({ icon: Icon, label, className }: Props) => {
  return (
    <Button
      type="submit"
      className={`w-full cursor-pointer bg-neutral-900 text-xs text-neutral-50 hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-900 dark:hover:bg-neutral-200 ${className}`}
    >
      <Icon /> {label}
    </Button>
  )
}

export default CustomButton
