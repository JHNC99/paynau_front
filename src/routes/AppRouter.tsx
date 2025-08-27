import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import PersonDetailPage from "../pages/PersonDetailPage";
import NotFoundPage from "../pages/NotFoundPage";
import Spinner from "../components/ui/Spinner";
import Alert from "../components/ui/Alert";

export default function AppRouter() {
  return (
    <BrowserRouter>
    <Spinner />
    <Alert />
      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* Detalle de persona */}
        <Route path="/persons/:id" element={<PersonDetailPage />} />

        {/* Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
