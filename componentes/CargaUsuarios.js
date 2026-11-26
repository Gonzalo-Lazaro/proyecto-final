import { useState } from 'react';

// Hook que se encarga de pedir los usuarios a la API
export function useCargaUsuarios(url = 'http://localhost:3000/api/usuarios') {
  // Aquí se guarda la lista de usuarios que llega de la API
  const [usuarios, setUsuarios] = useState([]);

  // Petición GET a la API en Node.js
  function cargarUsuarios() {
    fetch(url)
      .then(res => res.json())
      .then(datos => setUsuarios(datos));
  }

  // Devuelve la lista y la función para cargarla
  return { usuarios, cargarUsuarios };
}