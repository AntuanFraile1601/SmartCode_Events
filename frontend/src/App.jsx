import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Inicio from "./modules/inicio/pages/inicio";
import Registro from "./modules/autenticacion/pages/registro"; 

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
         <Route path="/registro" element={<Registro />} />  
      </Routes>

      <Footer />
    </>
  );
}

export default App;