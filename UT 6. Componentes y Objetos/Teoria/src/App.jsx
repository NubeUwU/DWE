import Galeria from "./components/Galeria";
import { ColFotos } from "./components/ColFotos";
function App() {
  return (
    <div className="App">
      <Galeria fotos={ColFotos} />
    </div>
  );
}
