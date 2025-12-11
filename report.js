// report.js
import { normalize } from './data/loader.js';
import { totals, byCategory } from './logic/summary.js';
import { renderReport } from './format/text.js';

// Dataset de prueba en memoria (puedes reemplazarlo por otro)
const sample = [
  { categoria: 'alimentos', monto: 150000 },
  { categoria: 'tecnologia', monto: 250000 },
  { categoria: 'alimentos', monto: 130000 },
  { categoria: 'tecnologia', monto: 200000 },
  { categoria: 'servicios', monto: 150000 },
];

try {
  const rows = normalize(sample); // 1) normalización/validación
  const { total, avg } = totals(rows); // 2) resumen
  const byCat = byCategory(rows); // 3) por categoría
  const meta = { // 4) metadatos opcionales
    fecha: new Date().toISOString().slice(0, 10),
    registros: rows.length
  };
  const output = renderReport({ total, avg, byCat, meta }); // 5) formateo
  console.log(output); // 6) salida
} catch (err) {
  console.error('Error al generar reporte:', err.message);
  process.exitCode = 1;
}
