
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Solutions from "./components/Solutions";
import WorkProcess from "./components/WorkProcess";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import Enquiries from "./admin/pages/Enquiries";
import Quotations from "./admin/pages/Quotations";
import AdminLayout from "./admin/components/AdminLayout";
import ServicePage from "./pages/ServicePage";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WhyChooseUs />
      <Solutions />
      <WorkProcess />
      <Contact />
      <Footer />
    </>
  );
}

function ProtectedRoute({ children }) {
  const token = sessionStorage.getItem("adminToken");

  return token ? children : <Navigate to="/admin" replace />;
}

function PublicLayout() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:slug" element={<ServicePage />} />
      </Routes>

      <FloatingWhatsApp />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/enquiries"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Enquiries />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/quotations"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Quotations />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        <Route path="/*" element={<PublicLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
