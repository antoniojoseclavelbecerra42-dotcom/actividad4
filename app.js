const API_URL = 'https://jsonplaceholder.typicode.com/users';
const statusDiv = document.getElementById('status');
const usersContainer = document.getElementById('users-container');

async function obtenerUsuarios() {
  // 1. Mostrar estado de carga inicial
  statusDiv.textContent = 'Cargando...';
  statusDiv.classList.remove('error');
  statusDiv.style.display = 'block';
  usersContainer.innerHTML = '';

  try {
    // 2. Petición GET asíncrona con Axios
    const respuesta = await axios.get(API_URL);
    const usuarios = respuesta.data;

    // 3. Ocultar el mensaje "Cargando..." al recibir los datos
    statusDiv.style.display = 'none';

    // 4. Renderizar las 10 tarjetas de usuarios
    usuarios.forEach((usuario) => {
      const card = document.createElement('article');
      card.classList.add('card');

      card.innerHTML = `
        <h2>${usuario.name}</h2>
        <p><span>Email:</span> ${usuario.email}</p>
        <p><span>Ciudad:</span> ${usuario.address.city}</p>
      `;

      usersContainer.appendChild(card);
    });
  } catch (error) {
    // 5. Manejo de errores en caso de fallo en la petición
    console.error('Error al obtener los usuarios:', error);
    statusDiv.textContent = 'Ocurrió un error al cargar los usuarios. Intenta nuevamente.';
    statusDiv.classList.add('error');
  }
}

// Ejecutar la función al cargar la página
obtenerUsuarios();