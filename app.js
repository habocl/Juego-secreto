/*let titulo = document.querySelector("h1");
titulo.innerHTML = "Juego Del numero secreto"

let parrafo = document.querySelector("p");
parrafo.innerHTML = "Indica Un Numero del 1 al 10";*/


let numeroSecreto = 0;
let intento= 0;
let listaNumerosSorteados =[];
let numeroMaximo =3;
//funciones 
function asignarTextoElemento(elemento, texto)
{
let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
return;

}

function VerificarIntento () {
    let nuemroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
      
    if (nuemroDeUsuario === numeroSecreto)
    {asignarTextoElemento("p",`Acertaste El numero en ${intento} ${(intento === 1) ? "Vez" : "Veces"}`)
    document.getElementById("reiniciar").removeAttribute("disabled");
     }

       
        else
            // el usuario no acertó
        {
            if (nuemroDeUsuario > numeroSecreto)
            {asignarTextoElemento ("p","El numero secreto es menor");} 
            else 
            { asignarTextoElemento ("p","El numero secreto es mayor");}
        }
    intento++;
    limpiarCaja();

return;
}

function limpiarCaja (){
document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto(){

    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sortemos todos los numeros 
    if(listaNumerosSorteados == numeroMaximo){
        asignarTextoElemento("p", "Ya Se sortearon todo los numeros posible");

    } else{

    //si el nuemro generado esta incluido en la lista
    if(listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();

    }else {
     listaNumerosSorteados.push(numeroGenerado);
     return numeroGenerado;     
    }
    }
}



function generarNumeroSecreto() {
return Math.floor(Math.random()*numeroMaximo)+1;
   
}

function condicionesIniciales(){
    asignarTextoElemento("H1", "Juego Del Numero Secreto!");
asignarTextoElemento("p",`Indicar un numero del 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intento= 1;

}

function reiniciarJuego ()
{
// limpiar caja
 limpiarCaja();
//indicar mensjae de intervalo de numeros 
//generar el numero aleatorios
// inicializar el nuemro intentos 
condicionesIniciales();
//deshabilitar el boton nuevo juego
document.querySelector("#reiniciar").setAttribute("disabled","true");

}

condicionesIniciales();

