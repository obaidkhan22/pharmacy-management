import { ThemeProvider } from "./components/theme-provider"
import LoginPage from "./pages/Login"

export default function App() {
  return (
    <>
      <ThemeProvider>
        <LoginPage />
      </ThemeProvider>
    </>
  )
}
