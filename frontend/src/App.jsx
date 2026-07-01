import {

  Routes,
  Route,
  Navigate

} from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import LoginPage from "./pages/LoginPage"
import PredictionPage from "./pages/PredictionPage"

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Navigate to="/dashboard" />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        path="/prediction"
        element={<PredictionPage />}
      />

    </Routes>

  )

}

export default App