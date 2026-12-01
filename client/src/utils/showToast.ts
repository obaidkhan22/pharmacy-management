import { toast } from "@/components/ui/toast"

export default function showToast(title: string, description: string) {
  const id = toast.add({
    title: title,
    description,
    actionProps: {
      onClick() {
        toast.close(id)
      },
    },
  })
}
