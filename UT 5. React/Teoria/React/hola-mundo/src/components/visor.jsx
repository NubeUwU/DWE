import { useState } from "react";
import "./visor.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlay,
  faForward,
  faBackward,
} from "@fortawesome/free-solid-svg-icons";
const Visor = ({ imagenes }) => {
  const [indice, setIndice] = useState(0);
  const ultimoIndice = imagenes.length - 1;
  const siguiente = () => setIndice(indice === ultimoIndice ? 0 : indice + 1);
  const anterior = () => setIndice(indice === 0 ? ultimoIndice : indice - 1);
  const primera = () => setIndice(0);
  const ultima = () => setIndice(ultimoIndice);
  return (
    <div className="visor">
      <img
        src={"/images/" + imagenes[indice]}
        alt={`Imagen ${indice + 1} de ${imagenes.length}`}
        className="imagen"
      />
      <p>
        {indice + 1} / {imagenes.length}
      </p>
      <div className="botones">
        <button onClick={primera} aria-label="Primera">
          <FontAwesomeIcon icon={faBackward} />
        </button>
        <button onClick={anterior} aria-label="Anterior">
          <FontAwesomeIcon icon={faPlay} className="flip-horizontal" />
        </button>
        <button onClick={siguiente} aria-label="Siguiente">
          <FontAwesomeIcon icon={faPlay} />
        </button>
        <button onClick={ultima} aria-label="Última">
          <FontAwesomeIcon icon={faForward} />
        </button>
      </div>
    </div>
  );
};
export default Visor;
