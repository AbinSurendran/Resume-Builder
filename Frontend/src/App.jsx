import React from "react";
import "./App.css";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import { Route, Routes } from "react-router-dom";
import Pnf from "./Pages/Pnf";
import LandingPage from "./Pages/LandingPage";
import ResumeGenerator from "./Pages/ResumeGenerator";
import Form from "./Pages/Form";
import History from "./Pages/History";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/resume" element={<ResumeGenerator />} />
        <Route path="/form" element={<Form />} />
        <Route path="/history" element={<History />} />
        <Route path="/*" element={<Pnf />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
