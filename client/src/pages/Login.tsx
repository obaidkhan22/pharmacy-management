import { AnimatedBackground } from "@/components/AnimatedBackground"
import LoginForm from "@/components/LoginForm"

export default function LoginPage() {
  // ...state & handlers

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      <AnimatedBackground />
      <LoginForm />
    </div>
  )
}
