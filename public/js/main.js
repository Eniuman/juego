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

*/

let datos_gen =[
    {
     "nombre":"Eniuman ",
     "semestre":13 ,
     "carrerra":"sistemas ",
     "horas":[1,2,3,4]
    },
        {
     "nombre":"Ana ",
     "semestre":9 ,
     "carrerra":"turismo ",
     "horas":[1,2,3,4]
    },
        {
     "nombre":"pepe nava fierro ",
     "semestre":6 ,
     "carrerra":"gestion ",
     "horas":[1,2,3,4]
    }
]
datos_gen.map((datos)=>{
    let {nombre,semestre,carrerra,horas}=datos
    console.log("nombre: ",nombre)
    console.log("semestre: ",semestre)
    console.log("carrera: ",carrerra)
    console.log("horas: ")
    horas.map(hora =>console.log(hora));
    console.log("------------------------------------")
})
datos_gen.map(({nombre,semestre,carrerra,horas})=>{
    console.log(`
        nombre: ${nombre}
        semestre: ${semestre}
        carrera: ${carrerra}
        horas: ${horas.map( hora => `: ${hora}`)}
        `)
});

let mostrar_datos=()=>{
    datos_gen.map(({nombre,semestre,carrerra,horas})=>{
        console.log(`
            Nombre:${nombre}
            Semestre:${semestre}
            Carrera:${carrerra}
            Horas:${horas.map( hora =>`h:${hora}`)}
            `)
    });
}

let btn1 = document.getElementById("btn_agregar");
btn1.removeEventListener("click",()=>{
    let data = {};
    let arreglo = document.getElementById("horas").value;
    data['nombre'] = document.getElementById("nombre").value;
    data['semestre'] = document.getElementById("semestre").value;
    data['carrera'] = document.getElementById("carrera").value;
    data['horas'] = arreglo.split(",");
    datos_gen.push(data);
    mostrar_datos();
    
})