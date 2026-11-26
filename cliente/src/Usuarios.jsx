import './Usuarios.css';
import { useCargaUsuarios, BotonCargar, ListaUsuarios } from 'componentes-usuarios';

function Usuarios() {
  // Hook del paquete: devuelve la lista y la función de carga
  const { usuarios, cargarUsuarios } = useCargaUsuarios();

  return (
    <div className="contenido">
      <h1>Listado de usuarios</h1>

      <BotonCargar onClick={cargarUsuarios} />

      {usuarios.length === 0 && (
        <p className="mensaje">Pulsa el botón para cargar los usuarios</p>
      )}

      <ListaUsuarios usuarios={usuarios} />
    </div>
  );
}

export default Usuarios;