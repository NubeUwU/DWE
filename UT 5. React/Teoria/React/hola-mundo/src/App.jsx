import "./App.css";
import Estados from "../components/estados";
import Visor from "./components/visor";
function App() {
  const imagenesSrc = new Array(
    "imagen1.png",
    "imagen2.png",
    "imagen3.png",
    "imagen4.png",
    "imagen5.jpg",
    "imagen6.jpg",
    "imagen7.webp",
  );
  return (
    <div className="App">
      <header className="App-header">
        <Visor imagenes={imagenesSrc} />
      </header>
    </div>
  );
}
export default App;
