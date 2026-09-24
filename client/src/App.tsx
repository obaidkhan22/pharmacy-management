import { ThemeProvider } from "./components/theme-provider"
import { Toaster } from "./components/ui/toast"
import LoginPage from "./pages/Login"

export default function App() {
  return (
    <>
      <ThemeProvider>
        <Toaster />
        <LoginPage />
      </ThemeProvider>
    </>
  )
}
