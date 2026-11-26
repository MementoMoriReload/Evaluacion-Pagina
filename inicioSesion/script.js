const API = 'http://localhost:8080/api/v1';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const mensajeFeedback = document.getElementById('mensajeFeedback');

    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        ocultarMensaje();

        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        if (!username || !password) {
            mostrarMensaje("Por favor, completa todos los campos.", "error");
            return;
        }

        try {
            const res = await fetch(`${API}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();

            if (!res.ok) {
                mostrarMensaje(data.message || "Error al iniciar sesión.", "error");
                return;
            }

            localStorage.setItem('usuarioLogueado', JSON.stringify(data));
            mostrarMensaje(`¡Bienvenido/a, ${data.nombre}! Redirigiendo...`, "exito");
            setTimeout(() => {
                window.location.href = "/inicio/inicio.html";
            }, 1500);
        } catch (e) {
            mostrarMensaje("No se pudo conectar con el servidor.", "error");
        }
    });

    function mostrarMensaje(texto, tipo) {
        if (!mensajeFeedback) return;
        mensajeFeedback.textContent = texto;
        mensajeFeedback.className = `mensaje-feedback ${tipo}`;
        mensajeFeedback.style.display = 'block';
    }

    function ocultarMensaje() {
        if (!mensajeFeedback) return;
        mensajeFeedback.textContent = '';
        mensajeFeedback.className = 'mensaje-feedback';
        mensajeFeedback.style.display = 'none';
    }
});