import { useParams } from "react-router";
import music from '../../assets/images/instrumentos.jpeg';

import '../../styles/VistaMusico.css';

function VistaMusico(){
    const param = useParams();
    return(
        <div className="contenedorMusical pt0" >
            <div className="row g-4 modoMusic">
            <div className="cabezeraMusic ">
                <div className="t contenedorimg">
                    <img className="imagenMusic" src={music} alt="musico" />
                </div>
                
                
            </div>
            <div></div>
            <div></div>
            <div></div>

            </div>
        </div>
    )

}

export default VistaMusico;