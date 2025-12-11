/**
 * format/text.js
 * Formatea el reporte como texto legible para consola.
 *
 * renderReport({ total, avg, byCat, meta })
 *
 * - total: número
 * - avg: número
 * - byCat: array [{ categoria, total, count }]
 * - meta: objeto opcional (fecha, registros, etc.)
 *
 * Devuelve string listo para console.log.
 */

function fmtNumber(n) {
  // Formateo local (miles y decimales). No asumimos símbolo de moneda fijo.
  // Usamos 'es-CO' para formato de miles (p.e. 150.000)
  return Number(n).toLocaleString('es-CO', { maximumFractionDigits: 2 });
}

export function renderReport({ total = 0, avg = 0, byCat = [], meta = {} } = {}) {
  const lines = [];
  const title = 'REPORTE DE VENTAS/GASTOS';
  const separator = '-'.repeat(50);

  lines.push(separator);
  lines.push(title);
  lines.push(separator);

  if (meta && Object.keys(meta).length > 0) {
    const metaParts = [];
    if (meta.fecha) metaParts.push(`Fecha: ${meta.fecha}`);
    if (typeof meta.registros === 'number') metaParts.push(`Registros: ${meta.registros}`);
    if (meta.note) metaParts.push(meta.note);
    if (metaParts.length) {
      lines.push(metaParts.join(' | '));
      lines.push(separator);
    }
  }

  lines.push('RESUMEN GENERAL:');
  lines.push(`  Total general : ${fmtNumber(total)}`);
  lines.push(`  Promedio / registro : ${fmtNumber(avg)}`);
  lines.push('');
  lines.push('POR CATEGORÍA (ordenado de mayor a menor):');

  if (!Array.isArray(byCat) || byCat.length === 0) {
    lines.push('  (No hay registros por categoría)');
  } else {
    // Enumerar con ranking
    byCat.forEach((c, i) => {
      lines.push(
        `  ${i + 1}. ${c.categoria} — total: ${fmtNumber(c.total)}  (registros: ${c.count})`
      );
    });
  }

  lines.push(separator);
  return lines.join('\n');
}
