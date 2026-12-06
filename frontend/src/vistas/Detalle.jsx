import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function Detalle() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function cargarProducto() {
      try {
        setCargando(true);
        setError(null);
        const respuesta = await fetch(`${API_URL}/api/productos`);
        if (!respuesta.ok) {
          throw new Error('No se pudo cargar el producto');
        }
        const datos = await respuesta.json();
        const encontrado = datos.find((item) => String(item.id) === String(id));
        if (!encontrado) {
          throw new Error('Producto no encontrado');
        }
        setProducto(encontrado);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    }

    cargarProducto();
  }, [id]);

  if (cargando) {
    return <p>Cargando detalle...</p>;
  }

  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
        <Link to="/">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div>
      <h2>{producto.nombre}</h2>
      <p>{producto.descripcion}</p>
      <p>Precio: ${producto.precio}</p>
      <Link to="/">Volver al catálogo</Link>
    </div>
  );
}

export default Detalle;