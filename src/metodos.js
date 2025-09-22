
const mostrar_Alerta=()=>{ //para r mensajes puros 
    alert ("Mensaje de alerta");

}
const mensaje_consola =()=>{
    console.log("mensaje de consola");
}
export {mensaje_consola,mostrar_Alerta};     //si se pone ()en una función, es por que ya la estamos usando, solo debemos ocupar una sola vez el export