import ProductoCard from '../componentes/ProductoCard';
import { productos } from '../datos/productos';

function Catalogo() {
  return (
    <div>
      <h1>Catálogo de TiendaSimple</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        {productos.map((prod) => (
          <ProductoCard key={prod.id} producto={prod} />
        ))}
      </div>
    </div>
  );
}

export default Catalogo;