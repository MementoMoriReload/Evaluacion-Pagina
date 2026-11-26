const API = 'http://localhost:8080/api/v1';
const btnregistro = document.getElementById('btn-registro');

function renderizarTabla(idEdificio, personas) {
    const tbody = document.getElementById(`tbody-${idEdificio}`);
    if (!tbody) return;

    tbody.innerHTML = '';

    if (personas.length === 0) {
        const trVacia = document.createElement('tr');
        trVacia.className = 'fila-vacia';
        const td = document.createElement('td');
        td.colSpan = 4;
        td.textContent = 'Sin registros de personas';
        trVacia.appendChild(td);
        tbody.appendChild(trVacia);
    }

    personas.forEach(p => {
        const tr = document.createElement('tr');

        const tdNombre = document.createElement('td');
        tdNombre.textContent = p.visitante ? `${p.nomPersona} (Visitante)` : p.nomPersona;

        const tdRut = document.createElement('td');
        tdRut.textContent = p.rut;

        const tdEstado = document.createElement('td');
        const strongEstado = document.createElement('strong');
        const esDentro = p.estado === 'DENTRO';
        strongEstado.className = `status ${esDentro ? 'dentro' : 'fuera'}`;
        strongEstado.textContent = esDentro ? 'Dentro' : 'Fuera';
        tdEstado.appendChild(strongEstado);

        const tdHora = document.createElement('td');
        tdHora.textContent = p.hora;

        tr.appendChild(tdNombre);
        tr.appendChild(tdRut);
        tr.appendChild(tdEstado);
        tr.appendChild(tdHora);
        tbody.appendChild(tr);
    });

    actualizarContador(idEdificio);
}

async function cargarDatos() {
    try {
        const res = await fetch(`${API}/Edificio/personas`);
        if (!res.ok) throw new Error('Respuesta no válida');
        const datos = await res.json();
        for (const idEdificio in datos) {
            renderizarTabla(idEdificio, datos[idEdificio]);
        }
    } catch (e) {
        alert('No se pudieron cargar los datos del servidor.');
    }
}

btnregistro.addEventListener('click', async function () {
    const idEdificio = document.getElementById('selectEdificio').value;
    const inputNombre = document.getElementById('nombre');
    const inputRut = document.getElementById('rut');
    const nombreInput = inputNombre.value.trim();
    const rutInput = inputRut.value.trim();
    const errorNombre = document.getElementById('errorNombre');
    const errorRUT = document.getElementById('errorRUT');
    const errorEdificio = document.getElementById('errorEdificio');

    let esValido = true;

    if (nombreInput === '') {
        errorNombre.textContent = 'Tienes que agregar un nombre.';
        esValido = false;
    } else {
        errorNombre.textContent = '';
    }

    if (rutInput === '') {
        errorRUT.textContent = 'Tienes que agregar un RUT.';
        esValido = false;
    } else if (rutInput.length !== 9) {
        errorRUT.textContent = 'El RUT debe tener 9 caracteres.';
        esValido = false;
    } else {
        errorRUT.textContent = '';
    }

    if (idEdificio === '') {
        errorEdificio.textContent = 'Tienes que escoger un edificio';
        esValido = false;
    } else {
        errorEdificio.textContent = '';
    }

    const radioSeleccionado = document.querySelector('input[name="tipo_registro"]:checked');
    if (!radioSeleccionado) {
        alert('Por favor, selecciona un tipo de movimiento.');
        return;
    }

    if (!esValido) return;

    const tipo = radioSeleccionado.dataset.tipo;
    const esVisitante = radioSeleccionado.dataset.visitante === 'true';

    btnregistro.disabled = true;
    try {
        const res = await fetch(`${API}/Edificio`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nomPersona: nombreInput,
                rut: rutInput.toUpperCase(),
                edificioId: idEdificio,
                tipo: tipo,
                visitante: esVisitante
            })
        });
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
            alert(data.message || 'No se pudo registrar el movimiento.');
            return;
        }

        inputNombre.value = '';
        inputRut.value = '';
        await cargarDatos();
    } catch (e) {
        alert('No se pudo conectar con el servidor.');
    } finally {
        btnregistro.disabled = false;
    }
});

function actualizarContador(idEdificio) {
    const tbody = document.getElementById(`tbody-${idEdificio}`);
    if (!tbody) return;

    const dentro = tbody.querySelectorAll('.status.dentro').length;
    const badge = document.getElementById(`contador-${idEdificio}`);
    if (badge) badge.textContent = `${dentro} dentro`;
}

cargarDatos();