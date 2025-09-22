import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Developers from "./pages/Developers";
import Contact from "./pages/Contact";
import SignIn from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import SignUp from "./pages/Register";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ApiDocs from "./pages/ApiDocs";
import Sdks from "./pages/Sdks";
import JavaScriptDocs from "./pages/JavaScriptDocs";
import PythonDocs from "./pages/PythonDocs";
import JavaDocs from "./pages/JavaDocs";
import Tutorials from "./pages/Tutorials";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Redirect / → /my-project */}
        <Route path="/" element={<Navigate to="/my-project" replace />} />

        <Route path="/my-project" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/developers" element={<Developers />} />
        <Route path="/developers/api-docs" element={<ApiDocs />} />
        <Route path="/developers/sdks" element={<Sdks />} />
        <Route path="/developers/sdks/javascript-docs" element={<JavaScriptDocs />} />
        <Route path="/developers/sdks/python-docs" element={<PythonDocs />} />
        <Route path="/developers/sdks/java-docs" element={<JavaDocs />} />
        <Route path="/developers/tutorials" element={<Tutorials />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      <Footer />
    </Router>
  );
}

export default App;
