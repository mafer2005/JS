//CAMBIAR TEXTO 
const Boton=document.getElementById('miBoton')//poner el id del boton
const parrafo=document.getElementById('miParrafo')

function cambiarTexto(){
    parrafo.textContent="Texto cambiado con JS"
}

Boton.addEventListener('click',cambiarTexto)