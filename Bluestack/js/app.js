document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const user = document.getElementById('user').value;
            const pass = document.getElementById('pass').value;

            try {
                const response = await fetch('backend/api.php?accion=login', {
                    method: 'POST',
                    body: JSON.stringify({ user, pass })
                });
                if (response.ok) {
                    window.location.href = 'dashboard.html';
                } else {
                    alert("Acceso denegado: Credenciales incorrectas");
                }
            } catch (error) {
                alert("Error de conexión con el servidor");
            }
        });
    }

    if (document.getElementById('tablaProductos')) {
        cargarProductos();
    }
});

async function cargarProductos() {
    const res = await fetch('backend/api.php?accion=leer');
    const data = await res.json();
    const tabla = document.getElementById('tablaProductos');
    tabla.innerHTML = "";
    data.forEach(p => {
        tabla.innerHTML += `<tr>
            <td>${p.nombre}</td>
            <td>${p.lote}</td>
            <td>${p.clasificacion}</td>
            <td>
                <button onclick="eliminarProducto(${p.id})" style="background:#666; padding:5px 10px; font-size:11px;">Eliminar</button>
            </td>
        </tr>`;
    });
}

async function guardarProducto() {
    const nombre = document.getElementById('nombreProd').value;
    const lote = document.getElementById('loteProd').value;
    const clasificacion = document.getElementById('clasiProd').value;

    if(!nombre || !lote || !clasificacion) return alert("Por favor complete todos los campos");

    await fetch('backend/api.php?accion=crear', {
        method: 'POST',
        body: JSON.stringify({ nombre, lote, clasificacion })
    });

    document.getElementById('nombreProd').value = "";
    document.getElementById('loteProd').value = "";
    cargarProductos();
}

async function eliminarProducto(id) {
    if (confirm("¿Está seguro de eliminar este registro?")) {
        await fetch(`backend/api.php?accion=eliminar&id=${id}`, { method: 'DELETE' });
        cargarProductos();
    }
}