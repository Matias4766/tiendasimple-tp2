import { BrowserRouter, Routes, Route } from 'react-router';
import Catalogo from './vistas/Catalogo';
import Detalle from './vistas/Detalle';

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <Routes>
          <Route path="/" element={<Catalogo />} />
          <Route path="/producto/:id" element={<Detalle />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
