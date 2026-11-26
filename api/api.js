// Importas el módulo 'http' usando sintaxis ES Modules
import http from 'http';

// Array con los 11 alumnos de la clase de Desarrollo de interfaces
const usuarios = [
  {
    id: 1,
    nombre: 'Gonzalo',
    apellidos: 'Lázaro',
    urlImagen: 'https://randomuser.me/api/portraits/men/1.jpg',
    fechaNacimiento: '2006-01-29',
    email: 'gonzalo.lazaro@gmail.com'
  },
  {
    id: 2,
    nombre: 'Noelia',
    apellidos: 'Orleans',
    urlImagen: 'https://randomuser.me/api/portraits/women/2.jpg',
    fechaNacimiento: '2003-03-23',
    email: 'noelia.orleans@gmail.com'
  },
  {
    id: 3,
    nombre: 'Máximo',
    apellidos: 'Yuste',
    urlImagen: 'https://randomuser.me/api/portraits/men/3.jpg',
    fechaNacimiento: '2001-12-14',
    email: 'maximo.yuste@gmail.com'
  },
  {
    id: 4,
    nombre: 'Jorge',
    apellidos: 'Ucendo',
    urlImagen: 'https://randomuser.me/api/portraits/men/4.jpg',
    fechaNacimiento: '2007-06-04',
    email: 'jorge.ucendo@gmail.com'
  },
  {
    id: 5,
    nombre: 'Sergio',
    apellidos: 'Ruiz',
    urlImagen: 'https://randomuser.me/api/portraits/men/5.jpg',
    fechaNacimiento: '1999-11-09',
    email: 'sergio.ruiz@gmail.com'
  },
  {
    id: 6,
    nombre: 'Abderrahman',
    apellidos: 'Labiod',
    urlImagen: 'https://randomuser.me/api/portraits/men/6.jpg',
    fechaNacimiento: '2000-08-10',
    email: 'abderrahman.labiod@gmail.com'
  },
  {
    id: 7,
    nombre: 'Andrés',
    apellidos: 'Dimidov',
    urlImagen: 'https://randomuser.me/api/portraits/men/7.jpg',
    fechaNacimiento: '2002-05-17',
    email: 'andres.dimidov@gmail.com'
  },
  {
    id: 8,
    nombre: 'Rodrigo',
    apellidos: 'Alcántara',
    urlImagen: 'https://randomuser.me/api/portraits/men/8.jpg',
    fechaNacimiento: '1999-09-04',
    email: 'rodrigo.alcantara@gmail.com'
  },
  {
    id: 9,
    nombre: 'Evis',
    apellidos: 'Amponsah',
    urlImagen: 'https://randomuser.me/api/portraits/men/9.jpg',
    fechaNacimiento: '2004-07-02',
    email: 'evis.amponsah@gmail.com'
  },
  {
    id: 10,
    nombre: 'Cristian',
    apellidos: 'Ceamanos',
    urlImagen: 'https://randomuser.me/api/portraits/men/10.jpg',
    fechaNacimiento: '2004-05-24',
    email: 'cristian.ceamanos@gmail.com'
  },
  {
    id: 11,
    nombre: 'Daniel',
    apellidos: 'Ionut',
    urlImagen: 'https://randomuser.me/api/portraits/men/11.jpg',
    fechaNacimiento: '1998-11-18',
    email: 'daniel.ionut@gmail.com'
  }
];

// Crea el servidor HTTP con soporte básico para CORS
const server = http.createServer((req, res) => {
  // Permite las peticiones desde el frontend en el puerto 5173
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/usuarios') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404);
    res.end('No encontrado');
  }
});

// El servidor escucha en el puerto 3000
server.listen(3000, () => {
  console.log('Servidor API muy sencillo en http://localhost:3000');
});