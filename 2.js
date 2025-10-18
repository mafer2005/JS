
const boton = document.getElementById('boton');
const input = document.getElementById('texto');
const lista = document.getElementById('lista');

function agregarElemento() {
    const textoIngresado = input.value.trim();

    if (textoIngresado !== "") {
        const nuevoItem = document.createElement('li');
        nuevoItem.textContent = textoIngresado; //pone dentro de li
        lista.appendChild(nuevoItem); // Agrega a la lista
        input.value = ""; // Limpia 
        input.focus(); 
    } else {
        alert("Ingrese algo");
    }
}

boton.addEventListener('click', agregarElemento);
