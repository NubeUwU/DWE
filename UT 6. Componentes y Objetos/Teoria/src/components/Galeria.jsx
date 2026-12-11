import Ficha from "./Ficha";

const Galeria = (props) => {
  const fotos = props.fotos;

  return (
    <div className="galeria">
      {fotos.map((foto) => (
        <Ficha key={foto.id} foto={foto} />
      ))}
    </div>
  );
};

export default Galeria;
