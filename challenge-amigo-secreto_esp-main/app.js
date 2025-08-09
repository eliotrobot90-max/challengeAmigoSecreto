const participantes = [];

function añadirParticipante() {
    const inputNombre = document.getElementById('amigo');
    const nombre = inputNombre.value.trim();

    if (!nombre) {
        alert("Por favor, introduce un nombre para el sorteo.");
        return; 
    }
    const nombreNormalizado = nombre.charAt(0).toUpperCase() + nombre.slice(1).toLowerCase();
    participantes.push(nombreNormalizado);
    actualizarListaParticipantes();
    inputNombre.value = '';
}

function actualizarListaParticipantes() {
    const listaHtml = document.getElementById('listaAmigos');
    listaHtml.innerHTML = ''; 
    participantes.forEach(nombre => {
        const li = document.createElement('li');
        li.textContent = nombre;
        listaHtml.appendChild(li);
    });
}

function sortearAmigo() {
    if (participantes.length === 0) {
        alert("Necesitas al menos un participante para realizar el sorteo.");
        return;
    }
    const indiceAleatorio = Math.floor(Math.random() * participantes.length);
    const amigoSorteado = participantes[indiceAleatorio];
    mostrarResultadoSorteo(amigoSorteado);
}

function mostrarResultadoSorteo(nombre) {
    const contenedorResultado = document.getElementById('resultado');
    contenedorResultado.innerHTML = ''; // Limpia el contenedor de resultados previos.

    const li = document.createElement('li');
    li.innerHTML = `<b>${nombre}</b>`;

    contenedorResultado.appendChild(li);
}