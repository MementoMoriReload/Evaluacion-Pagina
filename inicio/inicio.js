document.addEventListener("DOMContentLoaded", () => {
    const actualizarReloj = () => {
        const relojElemento = document.getElementById("reloj");
        if (!relojElemento) return;

        const ahora = new Date();
        const horas = String(ahora.getHours()).padStart(2, "0");
        const minutos = String(ahora.getMinutes()).padStart(2, "0");
        const segundos = String(ahora.getSeconds()).padStart(2, "0");

        relojElemento.textContent = `${horas}:${minutos}:${segundos}`;
    };

    actualizarReloj();
    setInterval(actualizarReloj, 1000);

    const cargarEstadoSistema = () => {
        const mensajeEstado = document.getElementById("mensajeEstado");
        if (!mensajeEstado) return;

        mensajeEstado.textContent = "Sistema Operativo • Servidor en línea";
        mensajeEstado.style.color = "#2e7d32"; // Tono verde indicando estado activo
    };

    cargarEstadoSistema();
});