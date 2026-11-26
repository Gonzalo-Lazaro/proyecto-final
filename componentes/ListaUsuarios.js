import { createElement } from 'react';

// Dibuja la lista de usuarios que recibe por props
function ListaUsuarios({ usuarios = [] }) {
  return createElement(
    'ul',
    { className: 'lista' },
    usuarios.map(u =>
      createElement(
        'li',
        { key: u.id, className: 'tarjeta' },
        createElement('img', { src: u.urlImagen, alt: u.nombre }),
        createElement(
          'div',
          { className: 'textos' },
          createElement('span', { className: 'nombre' }, `${u.nombre} ${u.apellidos}`),
          createElement('span', { className: 'fecha' }, u.fechaNacimiento),
          createElement('span', { className: 'email' }, u.email)
        )
      )
    )
  );
}

export default ListaUsuarios;