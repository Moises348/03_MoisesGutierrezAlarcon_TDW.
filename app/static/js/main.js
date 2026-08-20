document.addEventListener('DOMContentLoaded', () => {
    const btnMensaje = document.getElementById('btnMensaje');
    const btnContenido = document.getElementById('btnContenido');
    const btnEstilo = document.getElementById('btnEstilo');
    
    const mensaje = document.getElementById('mensaje');
    const titulo = document.getElementById('titulo');
    const card = document.getElementById('card');

    btnMensaje.addEventListener('click', () => {
        mensaje.classList.remove('hidden');
    });

    btnContenido.addEventListener('click', () => {
        titulo.textContent = '¡Contenido Modificado con Éxito!';
    });

    btnEstilo.addEventListener('click', () => {
        card.classList.toggle('bg-purple-50');
        card.classList.toggle('border-purple-400');
    });
});