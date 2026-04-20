import { BrowserRouter, Routes, Route  } from "react-router-dom";
import Login from "../pages/Auth/Login";
import MainLayout from "../components/MainLayout";
import PatientList from "../pages/Patient/PatientList";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Route */}
        <Route path="/" element={<Login />} />
        {/* Protected Layout Routes */}
        <Route
          path="/patient"
          element={<MainLayout />}
        >
          <Route path="dashboard" element={<PatientList />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}