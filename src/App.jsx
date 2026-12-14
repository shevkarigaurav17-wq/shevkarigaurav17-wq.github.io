
import "./App.css";
import Landingpage from "./pages/Landingpage";
import Features from "./pages/Features";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Signup from "./pages/auth/Signup";
import Login from "./pages/auth/Login";
import Forgotpass from "./pages/auth/Forgotpass";
import Dashboard from "./pages/dashboard/Dashboard";
import Services from "./pages/dashboard/Services";
import Incidents from "./pages/dashboard/Incidents";
import IncidentDetails from "./pages/dashboard/IncidentDetails";
import ServiceDetails from "./pages/dashboard/ServiceDetails";
import Settings from "./pages/dashboard/Settings";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/features" element={<Features />} />
        <Route path="/About" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgotpassword" element={<Forgotpass />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/services" element={<Services />} />
        <Route path="/incidents" element={<Incidents />} />
        <Route path="/incidents/:id" element={<IncidentDetails/>} />
        <Route path="/services/:id" element={<ServiceDetails/>} />
        <Route path="/settings" element={<Settings/>} />

        <Route
          path="*"
          element={
            <h1 className="text-center mt-5">
              404 - Page Not Found
            </h1>
          }
        />
      </Routes>
    
  );
}

export default App;
