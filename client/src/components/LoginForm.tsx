import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
            <div className="relative space-y-2">
              <Label
                htmlFor="email"
                className="text-neutral-900 dark:text-neutral-200"
              >
                Email
              </Label>
              <Input
                ref={inputRef}
                id="email"
                type="email"
                placeholder="nasr@example.com"
                autoComplete="email"
                className="placeholder:text-md border-neutral-200 bg-white pl-7 placeholder:text-sm dark:border-neutral-800 dark:bg-neutral-900"
              />
              <Mail
                className="absolute top-8 left-1.5 text-gray-300"
                size={18}
              />
            </div>

            {/* Password */}
            <div className="relative space-y-2">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="password"
                  className="text-neutral-900 dark:text-neutral-200"
                >
                  Password
                </Label>
                <a
                  href="#"
                  className="text-xs text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
                >
                  Forgot password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                className="placeholder:text-md border-neutral-200 bg-white pl-7 placeholder:text-sm dark:border-neutral-800 dark:bg-neutral-900"
              />
              <Lock
                className="absolute top-8 left-1.5 text-gray-300"
                size={18}
              />
            </div>

            {/* Remember me */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="remember"

                className="border-neutral-300 dark:border-neutral-700"
              />
              <Label
                htmlFor="remember"
                className="cursor-pointer text-sm font-normal text-neutral-700 dark:text-neutral-300"
              >
                Remember me for 30 days
              </Label>
            </div>

            {/* Submit */}
            <Button
              type="submit"

              className="w-full cursor-pointer bg-neutral-900 text-neutral-50 hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              <LogIn /> Sign In
            </Button>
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
