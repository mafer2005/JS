const Boton=document.getElementById('boton')
const textContador=document.getElementById('contador')

let contador=0;

function ContarClick(){
    contador++
    textContador.textContent = `Has hecho clic ${contador} ${contador === 1 ? 'vez' : 'veces'}.`;
}

Boton.addEventListener('click',ContarClick)