import { useParams, Link } from 'react-router';
import { productos } from '../datos/productos';

function Detalle() {
  const { id } = useParams();
  
  const producto = productos.find(p => p.id === Number(id));

  if (!producto) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Producto no encontrado</h2>
        <Link to="/">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>{producto.nombre}</h1>
      <p><strong>Precio:</strong> ${producto.precio}</p>
      <p><strong>Descripción:</strong> {producto.descripcion}</p>
      <br />
      <Link to="/">← Volver al catálogo</Link>
    </div>
  );
}

export default Detalle;