const express = require('express');
const cors = require('cors');

const PORT = process.env.PORT || 3000;
const origenesPermitidos = [
  'http://localhost:5173',
  'https://tiendasimple-tp2-iota.vercel.app',
  process.env.ORIGEN_WEB
].filter(Boolean);

const app = express();
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || origenesPermitidos.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('No permitido por CORS'));
      }
    }
  })
);
app.use(express.json());

const productos = [
  { id: 1, nombre: "Auriculares Inalámbricos", precio: 45000, descripcion: "Auriculares Bluetooth con cancelación de ruido y gran autonomía." },
  { id: 2, nombre: "Teclado Mecánico 60%", precio: 65000, descripcion: "Teclado compacto RGB con switches mecánicos de alta durabilidad." },
  { id: 3, nombre: "Mouse Ergonómico", precio: 25000, descripcion: "Diseño ergonómico vertical para reducir la fatiga en largas jornadas." },
  { id: 4, nombre: "Monitor 24 pulgadas", precio: 180000, descripcion: "Pantalla Full HD IPS con tasa de refresco de 100Hz." },
  { id: 5, nombre: "Webcam HD", precio: 35000, descripcion: "Cámara web con resolución 1080p ideal para clases y videollamadas." }
];

app.get('/api/productos', (req, res) => {
  res.json(productos);
});

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});