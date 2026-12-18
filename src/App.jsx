import React from "react";
import Header from "./Components/Header";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Tech from "./Pages/Tech";
import Project from "./Pages/Project";
import Contact from "./Pages/Contact";
import WhatsAppFloat from "./Pages/WhatsAppFloat"
import CallFloat from "./Pages/CallFloat"
export default function App() {
  return (
    <>
      <Header />
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 sm:px-6">
        <Home />
        <About />
        <Tech />
        <Project />
        <Contact />
        <WhatsAppFloat/>
        <CallFloat/>
      </main>
      <Footer />
    </>
  );
}
