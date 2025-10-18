const Boton = document.getElementById('mostrar');
const Bloque = document.getElementById('bloque');

function cambiar() {
    if (Bloque.style.display === 'none') {
        Bloque.style.display = 'block'; //muestra
    } else {
        Bloque.style.display = 'none'; //oculta
    }
}

Boton.addEventListener('click', cambiar);
