import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Lock, LogIn, Mail, Pill } from "lucide-react"
import { useEffect, useRef } from "react"
import CustomInput from "./CustomInput"
import CustomButton from "./CustomButton"
export default function LoginForm() {
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      <Card className="relative z-10 mx-4 w-full max-w-md border-neutral-200 bg-white/95 shadow-xl backdrop-blur-sm dark:border-neutral-800 dark:bg-neutral-950/95">
        {/* The Header of Our Login Form */}
        <CardHeader className="space-y-2 text-center">
          <div className="mx-auto flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 xl:h-11 xl:w-11 dark:bg-neutral-100">
              <Pill className="h-5 w-5 text-neutral-100 dark:text-neutral-900" />
            </div>
            <CardTitle className="text-center text-xl font-semibold tracking-tight text-neutral-900 xl:text-2xl dark:text-neutral-50">
              Nasr Pharmacy
            </CardTitle>
          </div>
          <CardDescription className="text-neutral-500 dark:text-neutral-400">
            Sign in to access your pharmacy database.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-4">
            {/* The Email Input of Our Login Page */}
            <CustomInput
              ref={inputRef}
              type="email"
              placeholder="nasr@example.com"
              icon={Mail}
              id="email"
              label="Email"
            />
            {/* Password */}
            <div className="relative">
              <CustomInput
                placeholder="••••••••"
                type="password"
                icon={Lock}
                label="Password"
                id="password"
              />
              <a
                href="#"
                className="absolute top-0 right-0 text-xs text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
              >
                Forgot password?
              </a>
            </div>

            {/* Remember me */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"
                className="border-neutral-300 dark:border-neutral-700"
              />
              <Label
                htmlFor="remember"
                className="lg:text-md cursor-pointer text-xs font-normal text-neutral-700 dark:text-neutral-300"
              >
                Remember me for 30 days
              </Label>
            </div>

            {/* Submit */}
            <CustomButton icon={LogIn} label="Sign In" />
          </form>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 pt-0">
          <div className="relative w-full">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-neutral-200 dark:border-neutral-800" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-neutral-500 dark:bg-neutral-950 dark:text-neutral-400">
                Or
              </span>
            </div>
          </div>
          <p className="text-center text-xs text-neutral-600 lg:text-sm dark:text-neutral-400">
            Don&apos;t have an account?{" "}
            <a
              href="#"
              className="text-xs font-medium text-neutral-900 underline-offset-4 hover:underline lg:text-sm dark:text-neutral-100"
            >
              Request access
            </a>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
