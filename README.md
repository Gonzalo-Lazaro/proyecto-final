# Proyecto final: API sencilla en Node.js, cliente en React y prototipo en Figma

He creado una aplicación que muestra la lista de los 11 alumnos de mi clase. Los datos los da una API que he hecho con Node.js y los enseña una página en la que usé React. También diseñé el prototipo en Figma.


![Resultado final](Imagenes/Proyecto-Final.png)

## Prototipo en Figma

[proyecto-final](https://www.figma.com/design/KfdseVjt3f7mXal6nDQ4qI/Pantalla-Principal?node-id=0-1&t=Rg2CAIJieia88Adz-1)

Tiene dos pantallas, **Inicio** y **Lista de usuarios**. Al pulsar el botón «Mostrar usuarios» se pasa de una a otra.

## Herramientas que he usado

* Figma
* Visual Studio Code
* Node.js y npm
* Vite + React
* Git y GitHub

## Estructura

* `api/api.js`: la API. Devuelve los 11 alumnos en JSON en la ruta `/api/usuarios`.
* `cliente/`: la página en React. El archivo principal es `src/Usuarios.jsx` y los estilos están en `src/Usuarios.css`.
* `componentes/`: el paquete con los tres componentes, ya empaquetado con `npm pack`.
* `Imagenes/`: la captura del resultado final.

## Los tres componentes

He dividido el código de React en tres partes:

* `useCargaUsuarios`: Pide los usuarios a la API y los guarda con `useState`.
* `BotonCargar`: El botón que carga los usuarios al hacer clic.
* `ListaUsuarios`: Dibuja la lista con la foto, el nombre, la fecha y el email de cada alumno.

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

## Preguntas

### 1. ¿Qué criterio de usabilidad o accesibilidad has aplicado en tu prototipo y por qué elegiste esos controles y colores?

He aplicado sobre todo el contraste de los colores y que la acción principal se entienda a la primera. Añadí un solo botón con el texto «Mostrar usuarios» porque lo único que se puede hacer es cargar la lista. Usé texto oscuro sobre fondo claro y texto blanco sobre el botón azul para que todo se lea bien.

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