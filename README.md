# Proyecto final: API sencilla en Node.js, cliente en React y prototipo en Figma

He creado una aplicación que muestra la lista de los 11 alumnos de mi clase. 
Los datos los da una API que he hecho con Node.js y los enseña una página en la que usé React. 
También diseñé el prototipo en Figma.

![Resultado final](Imagenes/Proyecto-Final.png)

## Prototipo en Figma

[proyecto-final](https://www.figma.com/design/KfdseVjt3f7mXal6nDQ4qI/Pantalla-Principal?node-id=0-1&t=Rg2CAIJieia88Adz-1)

Tiene dos pantallas, **Inicio** y **Lista de usuarios**. 
Al pulsar el botón «Mostrar usuarios» se pasa de una a otra.

## Herramientas que he usado

* Figma
* Visual Studio Code
* Node.js y npm
* Vite + React
* Git y GitHub

## Estructura

* `api/api.js`: La API. Devuelve los 11 alumnos en JSON en `/api/usuarios`.
* `cliente/`: La página en React. El archivo principal es `src/Usuarios.jsx` y los estilos están en `src/Usuarios.css`.
* `componentes/`: El paquete con los tres componentes.
* `Imagenes/`: La captura del resultado final.

## Los tres componentes

He dividido el código de React en tres partes. Están en el paquete `componentes`.

| Componente | Props | Qué hace |
|---|---|---|
| `useCargaUsuarios` | `url` (`http://localhost:3000/api/usuarios`) | Pide los usuarios a la API y los guarda con `useState`. Devuelve la lista y la función `cargarUsuarios`. |
| `BotonCargar` | `texto` («Mostrar usuarios»), `onClick` | Dibuja el botón y realiza la función al hacer clic. |
| `ListaUsuarios` | `usuarios`| Dibuja la lista con la foto, el nombre, la fecha y el email de cada alumno. |

Decidí hacer un hook personalizado porque un componente no puede devolver datos y así `Usuarios.jsx` puede usar la lista que se carga. Escribí los componentes con `createElement` que está en `BotonCargar`.

## Cómo ejecutarlo

Hacen falta dos terminales a la vez.

**API:**

```
cd api
node api.js
```

**Cliente:**

```
cd cliente
npm install
npm run dev
```

Después se abre http://localhost:5173/ y se pulsa **Mostrar usuarios**.

## Pruebas que he hecho

* Abrí `http://localhost:3000/api/usuarios` en el navegador y salen los 11 alumnos, con las tildes bien.
* Abrí `http://localhost:3000/` y sale «No encontrado», porque la API solo responde en `/api/usuarios`.
* Al pulsar «Mostrar usuarios» en el cliente aparecen las 11 tarjetas con foto, nombre, fecha y email, y desaparece el mensaje inicial.
* Instalé el paquete `.tgz` en el cliente y la aplicación siguió funcionando.
* Después de añadir el email, comprobé que se ve en la API y en la lista.

## Preguntas

### 1. ¿Qué criterio de usabilidad o accesibilidad has aplicado en tu prototipo y por qué elegiste esos controles y colores?

He aplicado sobre todo el contraste de los colores y que la acción principal se entienda a la primera. Puse un solo botón con el texto «Mostrar usuarios» porque lo único que se puede hacer es cargar la lista, y lo coloqué justo debajo del título para que sea lo primero que se ve. Usé texto oscuro sobre fondo claro y texto blanco sobre el botón azul, con un contraste por encima del 4,5:1 que pide WCAG AA. En el diseño los textos son de 16 px o más, y cada alumno tiene su tarjeta con el mismo orden (foto, nombre, fecha y email). Además añadí un mensaje antes de pulsar el botón, el texto alternativo en las fotos y un borde visible en el botón cuando se navega con el teclado.

### 2. ¿Qué ocurre en tu código desde que pulsas el botón hasta que aparece la lista de usuarios?

1. Al pulsar el botón se ejecuta la función `cargarUsuarios`.
2. Esa función hace un `fetch` a `http://localhost:3000/api/usuarios`.
3. La API responde con los usuarios en formato JSON.
4. Guardo esa respuesta en el estado con `setUsuarios`.
5. Al cambiar el estado, React vuelve a dibujar la página.
6. `ListaUsuarios` recorre la lista con `map()` y pinta una tarjeta por cada alumno.

### 3. ¿Qué es CORS y por qué tu API necesita configurarlo para que el cliente del puerto 5173 pueda llamarla?

CORS es una protección del navegador que impide que una página lea datos de otro origen. Mi cliente está en el puerto 5173 y mi API en el 3000, y para el navegador son orígenes distintos. Por eso la API envía la cabecera `Access-Control-Allow-Origin: http://localhost:5173`, que le dice al navegador que ese cliente tiene permiso para usar sus datos.

## Campo email

He añadido un campo `email` a cada usuario de la API y lo muestro en la lista.