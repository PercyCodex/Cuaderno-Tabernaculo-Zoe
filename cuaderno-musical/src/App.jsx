import './App.css';

import { Routes, Route, useLocation } from "react-router-dom"
import Encabezado from './Components/layout/Encabezado';
import Inicio from './Pages/Inicio';
import Canciones from './Pages/Cancionero';
import Herramientas from './Pages/Herramientas';
import Repertorios from './Pages/Repertorios';
import Login from './Pages/IniciarSesion/Login';
import VistaMusico from './Components/songs/VistaMusico';

function App() {
    const location = useLocation();
    const background = location.state?.background;

    return (
        <>
            <Encabezado />

            <main className="contenido-principal">

            <Routes location={background || location}>
                <Route path="/" element={<Inicio />} />
                <Route path="/Inicio" element={<Inicio />} />
                <Route path="/Cancionero" element={<Canciones />} />
                <Route path="/Repertorios" element={<Repertorios />} />
                <Route path="/Herramientas" element={<Herramientas />} />
                <Route path="/Login" element={<Login />} />

                <Route path="/canciones/:cancion/musico" element={<VistaMusico />} />

            </Routes>

            {background && (
                <Routes>
                    <Route path="/Login" element={<Login />} />
                </Routes>
            )}
            </main>
        </>
    )
}

export default App;