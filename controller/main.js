"use strict";

/*let miVariable= 0;
var miVariable2=1;


const datos= 100;
console.log(datos);

const mostrarAlerta= ()=>{
    alert("funcion_moderna");
}

const mostrarConsola = function (){
    alert("consola");
}
mostrarAlerta();
mostrarConsola();

//const saludar=()=>console.log("hola");
const saludar=nombre=>{
    const edad=(datoEdad)=>{
        return datoEdad;
    }
    console.log("hola, ",nombre, edad(25));
}
saludar("juas juas");




const saludar2 =(nombre="anonimo",edad="sin edad")=>{
    console.log("hola ",nombre,edad)
}
saludar2("Eniuman", 27);


const saludar3 =(nombre="anonimo")=>"hola "+nombre.toLocaleUpperCase();
console.log(saludar3("Eniuman"))


let arreglo = ["juan","pedro","yoyo","escuter","XD","dx"];
const [m1,m2,m3,m4,m5] = arreglo;
console.log(m4)
console.log(arreglo[0])


let arreglo2 =["juan","pedro","yoyo","escuter","XD","dx"];
arreglo2.map((marca,index)=>{
    console.log(index+") lo que sea: "+marca.toLocaleUpperCase())
})

let arreglo3 =arreglo2.map((marca)=> marca.toLocaleUpperCase());
console.log(arreglo3)

const objeto = {"nombre":"Eniuman ",
     "semestre":13 ,
     "carrerra":"sistemas ",
     "horas":[1,2,3,4]
    };
let {nombre,semestre,carrerra,horas} = objeto;
let [h1,h2,h3,h4]=horas;
console.log(h2)
console.log(nombre);
function calcularEdad(anioNacimiento, mesNacimiento, diaNacimiento, anioActual, mesActual, diaActual) {
    let edad = anioActual - anioNacimiento;

    // Comparativa
    if (mesActual < mesNacimiento || (mesActual === mesNacimiento && diaActual < diaNacimiento)) {
        edad--;
    }

    return edad;
}


console.log(calcularEdad(2000, 9, 10,    2025,9,1));



var datos_gen = [{
  "nombre": "Eniuman ",
  "semestre": 13,
  "carrerra": "sistemas ",
  "horas": [1, 2, 3, 4]
}, {
  "nombre": "Ana ",
  "semestre": 9,
  "carrerra": "turismo ",
  "horas": [1, 2, 3, 4]
}, {
  "nombre": "pepe nava fierro ",
  "semestre": 6,
  "carrerra": "gestion ",
  "horas": [1, 2, 3, 4]
}];
datos_gen.map(function (datos) {
  var nombre = datos.nombre,
    semestre = datos.semestre,
    carrerra = datos.carrerra,
    horas = datos.horas;
  console.log("nombre: ", nombre);
  console.log("semestre: ", semestre);
  console.log("carrera: ", carrerra);
  console.log("horas: ");
  horas.map(function (hora) {
    return console.log(hora);
  });
  console.log("------------------------------------");
});
datos_gen.map(function (_ref) {
  var nombre = _ref.nombre,
    semestre = _ref.semestre,
    carrerra = _ref.carrerra,
    horas = _ref.horas;
  console.log("\n        nombre: ".concat(nombre, "\n        semestre: ").concat(semestre, "\n        carrera: ").concat(carrerra, "\n        horas: ").concat(horas.map(function (hora) {
    return ": ".concat(hora);
  }), "\n        "));
});
var mostrar_datos = function mostrar_datos() {
  datos_gen.map(function (_ref2) {
    var nombre = _ref2.nombre,
      semestre = _ref2.semestre,
      carrerra = _ref2.carrerra,
      horas = _ref2.horas;
    console.log("\n            Nombre:".concat(nombre, "\n            Semestre:").concat(semestre, "\n            Carrera:").concat(carrerra, "\n            Horas:").concat(horas.map(function (hora) {
      return "h:".concat(hora);
    }), "\n            "));
  });
};
var btn1 = document.getElementById("btn_agregar");
  btn1.removeEventListener("click", function () {
  var data = {};
  var arreglo = document.getElementById("horas").value;
  data['nombre'] = document.getElementById("nombre").value;
  data['semestre'] = document.getElementById("semestre").value;
  data['carrera'] = document.getElementById("carrera").value;
  data['horas'] = arreglo.split(",");
  datos_gen.push(data);
  mostrar_datos();
});
*/
//parametros sprit y rest
let arg = [1,2,3,4];
let arg2 = [5,6,7,8];
let arg3 = [];
console.log(arg);
console.log(arg2)
arg3 =[...arg,...arg2];
console.log(arg3)

const funcion_mutipleARG = (...dato) => {
  let[dt1,dt2,dt3]=dato
  console.log(dt1);
  console.log(dt2)
  console.log(dt3)
  console.log(dato.map(dt =>console.log(dt)));
}
funcion_mutipleARG(...["lo que sea", "sistemas",4,"el mejor nuemro",'XD']);

/*const arreglo = [1,2,3,4];
console.log("origninal",arreglo);
let arreglo2 = [...arreglo];
console.log("arreglo origina",arreglo);
console.log("arreglo copia",arreglo2);
arreglo2.push(5);
arreglo.push(6)
console.log("arreglo origina",arreglo);
console.log("arreglo copia",arreglo2);*/

