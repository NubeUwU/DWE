import { useState } from "react";

const Estados = () => {
  const [estado, setEstado] = useState({
    titulo: "Por defecto",
    hora: new Date().toLocaleDateString(),
    numero: 0,
    numeros: [],
  });
  const cambiarEstado = () => {
    let numero = Math.round[Math.random() * 4];
    const numeros = [...estado.numeros, numero];
    setEstado({
      hora: new Date().toLocaleDateString,
      numeros: numeros,
      numero: numero,
      titulo: numero % 2 == 0 ? "Numero Par" : "Numero Impar",
    });
    console.log("cambiarEstado", estado);
  };
  const colores = ["red", "yellow ", "green", "blue", "orange"];

  return (
    <div style={{ backgroundColor: colores[estado.numero] }}>
      <header>
        <h1>
          {estado.titulo} - {estado.numero}
        </h1>
      </header>
      <div>
        <div>{estado.hora}</div>
        Pulsa el boton para cambiar el estado
      </div>
      <button onClick={cambiarEstado}>Cambiar el estado</button>
      <div>
        Numeros generados:
        <ul>
          {estado.numeros.map((n, i) => (
            <li key={i}>{n}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default Estados;
