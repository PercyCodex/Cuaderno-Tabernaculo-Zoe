import "../styles/cancionero.css"
import logo from '../assets/images/nube.jpeg'
import Interpretacion from '../Components/ui/ModalModoInterpretacion'
import { useState } from 'react';


function Cancionero() {

    const canciones = [
        { id: 1, titulo: "Levantate Jerusalem", tono: "G" },
        { id: 2, titulo: "Tu Fidelidad", tono: "D" },
        { id: 3, titulo: "Sana tu pueblo", tono: "D" },
        { id: 4, titulo: "Sana tu pueblo", tono: "D" },
        { id: 5, titulo: "Sana tu pueblo", tono: "D" },
        { id: 6, titulo: "Sana tu pueblo", tono: "D" },

    ];
    const [cancionActiva, setCancionActiva] = useState(null);
    return (
        <div className="container pt-0">
            <div className="row g-4 tarjetasCanciones">

                <div className="busqueda col-12 mb-3  ">
                    <div className="barrabusqueda">
                        <label htmlFor="buscar"></label>
                        <input type="text" name="buscador" id="buscar" placeholder="Busque la cancion" />
                    </div>
                </div>

                {canciones.map((c, index) => (
                    <div key={c.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" style={{ "--i": index }}>
                        <div
                            className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                            onClick={() => setCancionActiva(c.titulo)}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" />
                        </div>
                            <div className="p-3 ... abajo text-white">
                                <h5 className="fs-6 fw-bold mb-1">{c.titulo}</h5>
                                <p className="text-white small mb-2">Tono: {c.tono}</p>
                                <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div
                        className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                        onClick={() => setCancionActiva("Levantate Jerusalem")}
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                    >
                        <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" />
                        </div>

                        <div className="p-3 d-flex flex-column justify-content-between bg-dark text-white position-relative" style={{ zIndex: 2 }}>
                            <h5 className="fs-6 fw-bold mb-1">Levantate Jerusalem</h5>
                            <p className="text-white small mb-2">Tono: G</p>

                            <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                        </div>
                    </div>


                </div>

                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div
                        className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                        onClick={() => console.log("Clic en la canción")}
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                    >
                        <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" style={{ height: '160px' }} />
                        </div>

                        <div className="p-3 d-flex flex-column justify-content-between bg-dark text-white position-relative" style={{ zIndex: 2 }}>
                            <h5 className="fs-6 fw-bold mb-1">Levantate Jerusalem</h5>
                            <p className="text-white small mb-2">Tono: G</p>

                            <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                        </div>
                    </div>


                </div>



                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div
                        className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                        onClick={() => console.log("Clic en la canción")}
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                    >
                        <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" />
                        </div>

                        <div className="p-3 d-flex flex-column justify-content-between bg-dark text-white position-relative" style={{ zIndex: 2 }}>
                            <h5 className="fs-6 fw-bold mb-1">Levantate Jerusalem</h5>
                            <p className="text-white small mb-2">Tono: G</p>

                            <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                        </div>
                    </div>


                </div>




                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div
                        className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                        onClick={() => console.log("Clic en la canción")}
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                    >
                        <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" style={{ height: '160px' }} />
                        </div>

                        <div className="p-3 d-flex flex-column justify-content-between bg-dark text-white position-relative" style={{ zIndex: 2 }}>
                            <h5 className="fs-6 fw-bold mb-1">Levantate Jerusalem</h5>
                            <p className="text-white small mb-2">Tono: G</p>

                            <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                        </div>
                    </div>


                </div>




                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div
                        className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                        onClick={() => console.log("Clic en la canción")}
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                    >
                        <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" style={{ height: '160px' }} />
                        </div>

                        <div className="p-3 d-flex flex-column justify-content-between bg-dark text-white position-relative" style={{ zIndex: 2 }}>
                            <h5 className="fs-6 fw-bold mb-1">Levantate Jerusalem</h5>
                            <p className="text-white small mb-2">Tono: G</p>

                            <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                        </div>
                    </div>


                </div>



                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div
                        className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                        onClick={() => console.log("Clic en la canción")}
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                    >
                        <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" style={{ height: '160px' }} />
                        </div>

                        <div className="p-3 d-flex flex-column justify-content-between bg-dark text-white position-relative" style={{ zIndex: 2 }}>
                            <h5 className="fs-6 fw-bold mb-1">Levantate Jerusalem</h5>
                            <p className="text-white small mb-2">Tono: G</p>

                            <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                        </div>
                    </div>


                </div>




                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div
                        className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                        onClick={() => console.log("Clic en la canción")}
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                    >
                        <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" style={{ height: '160px' }} />
                        </div>

                        <div className="p-3 d-flex flex-column justify-content-between bg-dark text-white position-relative" style={{ zIndex: 2 }}>
                            <h5 className="fs-6 fw-bold mb-1">Levantate Jerusalem</h5>
                            <p className="text-white small mb-2">Tono: G</p>

                            <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                        </div>
                    </div>


                </div>




                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div
                        className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                        onClick={() => console.log("Clic en la canción")}
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                    >
                        <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" style={{ height: '160px' }} />
                        </div>

                        <div className="p-3 d-flex flex-column justify-content-between bg-dark text-white position-relative" style={{ zIndex: 2 }}>
                            <h5 className="fs-6 fw-bold mb-1">Levantate Jerusalem</h5>
                            <p className="text-white small mb-2">Tono: G</p>

                            <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                        </div>
                    </div>


                </div>



                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div
                        className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                        onClick={() => console.log("Clic en la canción")}
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                    >
                        <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" style={{ height: '160px' }} />
                        </div>

                        <div className="p-3 d-flex flex-column justify-content-between bg-dark text-white position-relative" style={{ zIndex: 2 }}>
                            <h5 className="fs-6 fw-bold mb-1">Levantate Jerusalem</h5>
                            <p className="text-white small mb-2">Tono: G</p>

                            <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                        </div>
                    </div>


                </div>



                <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                    <div
                        className="tarjeta-cancion h-100 shadow-sm rounded-4 overflow-hidden position-relative"
                        onClick={() => console.log("Clic en la canción")}
                        style={{ cursor: 'pointer', transition: 'transform 0.3s ease, border-color 0.3s ease' }}
                    >
                        <div className="imagen-cancion position-relative" style={{ pointerEvents: 'none' }}>
                            <img src={logo} alt="Canción" className="w-100 object-fit-cover" style={{ height: '160px' }} />
                        </div>

                        <div className="p-3 d-flex flex-column justify-content-between bg-dark text-white position-relative" style={{ zIndex: 2 }}>
                            <h5 className="fs-6 fw-bold mb-1">Levantate Jerusalem</h5>
                            <p className="text-white small mb-2">Tono: G</p>

                            <div className="boton-accion">
                                <span className="btn btn-sm btn-outline-light w-100">Ver Canción</span>
                            </div>
                        </div>
                    </div>


                </div>

            </div>
            {cancionActiva && (
                <Interpretacion
                    cancion={cancionActiva}
                    onClose={() => setCancionActiva(null)}
                />
            )}

        </div>

    );

}

export default Cancionero;