import '../../styles/interpretacion.css'
import { Link } from 'react-router';

function ModalModoInterpretacion({ cancion, onClose }) {

    if (!cancion) return null;
    const idUrl = cancion.replaceAll(" ", "-").toLowerCase();
    return (
        <div className="modal-overlay-custom">
            <div className="modal-card-custom position-relative bg-dark text-white p-3 rounded-4 shadow-lg border border-secondary">
                
                    <button type="button" className="close btn-close btn-close-white position-absolute top-0 end-0 m-2 px-1" onClick={onClose}></button>
                

                <h3 className="text-center mb-3 fs-4">{cancion}</h3>

                <div className="canciones">
                    <div className="tarjeta-modo">
                        <div className="imagenMusico imagen-modo"></div>
                        <div className="accion-modo">
                            <Link to={`/canciones/${idUrl}/musico`} onClick={onClose} className="btn btn-outline-light w-75 py-2">Músico</Link>
                        </div>
                    </div>

                    <div className="tarjeta-modo">
                        <div className="imagenCantante imagen-modo"></div>
                        <div className="accion-modo">
                            <Link to={`/canciones/${idUrl}/cantante`} onClick={onclose} className="btn btn-outline-light w-75 py-2">Cantante</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

}

export default ModalModoInterpretacion;