/*import 'bootstrap/dist/css/bootstrap.min.css';  
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import Main from "./Main.js"
import { mostrar_Alerta,mensaje_consola} from "./metodos.js";
//console.log("hola mundo");
const validar =()=>{} //funciones si estan afuera, metodos si estan adentro de corchetes
class Persona extends Main{
    #nombre;
    #apellido;
    #edad; // asi volvemos las propiedades de un metodo en privado 
    constructor (nombre,apellido,edad,sexo){
        super();
        this.#nombre = nombre;    //apunta a algo que ya esxiste dentro de la clase
        this.#apellido = apellido;
        this.#edad = edad; 
        this.sexo= sexo;
    }
    #saludar(){    //para hacerlo privado le podemos poner simplemente un # al inicio del nombre
        console.log("holra");
    }
    setNombre(nombre){
        this.#nombre = nombre; //para poder cambiar el nombre desde afuera de la clase
    }
    getnombre(){ //para poder obtener el nombre desde afuera de la clase
        return this.#nombre;
    }
    setApellido(apellido){
        this.#apellido =apellido //para poder obtener el apellido desde afuera de la clase
    }
    getApellido(){
        return this.#apellido;
    }
    setEdad(edad){
        this.#edad = edad //para poder obtener la edad desde afuera de la clase
    }   
    getEdad(){  
        return this.#edad;
    }


    mostrar(){
        console.log(`Nombre: ${this.#nombre}, Apellido: ${this.#apellido}, Edad: ${this.#edad}, Sexo: ${this.sexo}`);
        this.#saludar(); //para poder usar un metodo privado tenemos que mandarlo a traer en otro metodo dentro de la misma clase (encapsulamiento)
    }
}

let Persona1 = new Persona("juan","flores",25,"M");
Persona1.mostrar();
Persona1.setNombre("Eniuman"); //podemos cambiar el nombre porque no es privado, por que necesitamos usar las variables privadas
Persona1.mostrar();
Persona1.setApellido("Gomez"); 
Persona1.setEdad(30); 
Persona1.mostrar();
Persona1.mostrar_info();
mostrar_Alerta();
mensaje_consola();

let validación  = true;
let valor = validación ? validación ==  "hola" :"adios";
*/

/*
let objeto = new Main();

objeto.mostrar_info() */
const readline = require("readline");

function ask(pregunta) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  return new Promise(resolve => rl.question(pregunta, ans => {
    rl.close();
    resolve(ans);
  }));
}

async function ruletaRusa() {
  console.log("🎰 Bienvenido a la Ruleta Rusa 🎰");
  const moneda = await ask("Ingresa tu moneda: ");
  if (moneda !== "1") {
    console.log(" No ingresaste una moneda válida. Juego terminado.");
    return;
  }

  const tambor = [0,0,0,0,0,1];

  while (true) {
    await ask("Presiona ENTER para jalar del gatillo... ");
    const disparo = tambor[Math.floor(Math.random() * tambor.length)];

    if (disparo === 1) {
      console.log("\n ¡BANG! Has perdido...");
      break;
    } else {
      console.log("\n Escapaste con vida esta vez.");
      const seguir = (await ask("¿Quieres seguir jugando? (s/n): ")).toLowerCase();
      if (seguir !== "s") {
        console.log("\n Te retiras con vida. ¡Bien jugado!");
        break;
      }
    }
  }
}

ruletaRusa();
