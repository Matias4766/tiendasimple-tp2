import { Link } from 'react-router';

function ProductoCard({ producto }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px', borderRadius: '8px' }}>
      <h3>{producto.nombre}</h3>
      <p>Precio: ${producto.precio}</p>
      <Link to={`/producto/${producto.id}`}>Ver detalle</Link>
    </div>
  );
}

export default ProductoCard;