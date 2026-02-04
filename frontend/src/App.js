import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Jobs from "./pages/Jobs";
import Applicants from "./pages/Applicants";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* Candidate only */}
        <Route
          path="/jobs"
          element={
            <ProtectedRoute allowedRole="candidate">
              <Jobs />
            </ProtectedRoute>
          }
        />

        {/* Recruiter only */}
        <Route
          path="/applicants"
          element={
            <ProtectedRoute allowedRole="recruiter">
              <Applicants />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
