import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import PredictPage from "./pages/PredictPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import ProfilePage from "./pages/ProfilePage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import FeedbackPage from "./pages/FeedbackPage";
import UploadDatasetPage from "./pages/UploadDatasetPage";

function App() {
  const { token } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      <Route
        path="/dashboard"
        element={token ? <DashboardPage /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/predict"
        element={token ? <PredictPage /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/analytics"
        element={token ? <AnalyticsPage /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/upload-dataset"
        element={token ? <UploadDatasetPage /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/feedback"
        element={token ? <FeedbackPage /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/profile"
        element={token ? <ProfilePage /> : <Navigate to="/login" replace />}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;