import { BrowserRouter, Route, Routes } from "react-router-dom"
import LoginPage from "./pages/Login"
import AdminDashboard from "./pages/AdminDashboard"
export default function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
