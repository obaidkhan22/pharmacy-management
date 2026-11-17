import { AnimatedBackground } from "@/components/AnimatedBackground"
import { DarkModeToggle } from "@/components/DarkModeToggle"
import LoginForm from "@/components/LoginForm"

export default function LoginPage() {
  // ...state & handlers

  return (
    <>
      <AnimatedBackground />
      <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
        <div className="absolute top-2 right-4 z-100">
          <DarkModeToggle />
        </div>
        <LoginForm />
      </div>
    </>
  )
}
