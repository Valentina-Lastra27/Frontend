// Clase padre
class Juego {
  constructor(nombre, genero) {
    this.nombre = nombre;
    this.genero = genero;
  }

  iniciar() {
    return `Iniciando el juego ${this.nombre} (${this.genero})`;
  }
}

// Clase hija
class JuegoOnline extends Juego {
  constructor(nombre, genero, jugadores) {
    super(nombre, genero); // heredamos del padre
    this.jugadores = jugadores;
  }

  conectar() {
    return `Conectando ${this.jugadores} jugadores en ${this.nombre}`;
  }
}

// Crear objeto
const juego1 = new JuegoOnline("BattleCode", "Acción", 5);

// Uso
console.log(juego1.iniciar());   // heredado
console.log(juego1.conectar());  // propio