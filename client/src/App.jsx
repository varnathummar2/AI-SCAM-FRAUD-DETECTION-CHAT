import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import Cases from "./pages/Cases";
import Analytics from "./pages/Analytics";
import Login from "./pages/Login";
import OCRAnalyzer from "./pages/OCRAnalyzer";
import UrlScanner from "./pages/UrlScanner";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
  <Route path="/login" element={<Login />} />

<Route
  path="/register"
  element={<Register />}
/>

<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/cases"
  element={
    <ProtectedRoute>
      <Cases />
    </ProtectedRoute>
  }
/>

<Route
  path="/analytics"
  element={
    <ProtectedRoute>
      <Analytics />
    </ProtectedRoute>
  }
/>

<Route
  path="/ocr"
  element={
    <ProtectedRoute>
      <OCRAnalyzer />
    </ProtectedRoute>
  }
/>

<Route
  path="/url-scanner"
  element={
    <ProtectedRoute>
      <UrlScanner />
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;