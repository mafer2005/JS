const boton = document.getElementById('boton');
const contenido = document.getElementById('nombre');
const mensaje = document.getElementById('mensaje');

function validar(event) {
    event.preventDefault(); 


    const texto = contenido.value.trim(); //evita el comportamiento predeterminado del evento.

    if (texto === "") {
        mensaje.textContent = "Error: el campo nombre está vacío.";
        mensaje.style.color = "red";
    } else {
        mensaje.textContent = "Formulario enviado correctamente.";
        mensaje.style.color = "green";
    }
}

boton.addEventListener('click', validar);
