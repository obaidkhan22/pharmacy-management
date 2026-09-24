import { ThemeProvider } from "./components/theme-provider"
import LoginPage from "./pages/Login"

export default function App() {
  return (
    <>
      <ThemeProvider defaultTheme="light" storageKey="theme">
        <LoginPage />
      </ThemeProvider>
    </>
  )
}
