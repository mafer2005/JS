const Boton=document.getElementById('boton');
const Parrafo=document.getElementById('parrafo');

const colores=['red','green','blue'];
let indice=0

function cambiarColor(){
    Parrafo.style.color=colores[indice]
    indice=(indice+1) % colores.length//vuleve a 0
}

Boton.addEventListener('click',cambiarColor)