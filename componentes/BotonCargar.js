import { createElement } from 'react';

// Botón que ejecuta la acción que recibe por props
function BotonCargar({ texto = 'Mostrar usuarios', onClick = () => {} }) {
  return createElement('button', { className: 'boton', onClick }, texto);
}

export default BotonCargar;