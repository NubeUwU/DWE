import { useState } from "react";

const FormControlado = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");

  const cambioEntrada = (e) => {
    if (e.target.type === "text") {
      setNombre(e.target.value);
    } else if (e.target.type === "email") {
      setEmail(e.target.value);
    }
  };

  const envioForm = (e) => {
    e.preventDefault();
    alert(
      `Se ha enviado el formulario con el nombre ${nombre} y el correo ${email}`,
    );
  };

  return (
    <form onSubmit={envioForm}>
      <label>
        Nombre:
        <input type="text" value={nombre} onChange={cambioEntrada} />
      </label>

      <label>
        Correo Electrónico:
        <input type="email" value={email} onChange={cambioEntrada} />
      </label>

      <button type="submit">Enviar</button>
    </form>
  );
};

export default FormControlado;
