class Foto {
  constructor(inicializador) {
    this.id = inicializador.id;
    this.titulo = inicializador.titulo;
    this.descripcion = inicializador.descripcion;
    this.url = inicializador.url;
    this.alt = inicializador.alt;
    this.fecha = inicializador.fecha ?? new Date();
  }
  esNueva() {
    return this.id === undefined;
  }
}

export default Foto;
