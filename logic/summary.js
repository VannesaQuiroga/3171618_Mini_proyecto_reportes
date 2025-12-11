/**
 * logic/summary.js
 * Funciones puras para resumen:
 *  - totals(rows): { total, avg }  (no muta rows)
 *  - byCategory(rows): array ordenada desc [{ categoria, total, count }]
 *
 * rows: array de objetos { categoria: string, monto: number }
 */

export function totals(rows) {
  if (!Array.isArray(rows)) {
    throw new TypeError('totals: se esperaba un arreglo.');
  }

  // No mutamos rows; usamos reducción.
  const total = rows.reduce((acc, r) => acc + (typeof r.monto === 'number' ? r.monto : 0), 0);
  const count = rows.length;
  const avg = count === 0 ? 0 : total / count;

  return { total, avg };
}

export function byCategory(rows) {
  if (!Array.isArray(rows)) {
    throw new TypeError('byCategory: se esperaba un arreglo.');
  }

  // Agrupar sin mutar: creamos un Map (categoria -> { total, count })
  const map = rows.reduce((m, r) => {
    const cat = r.categoria;
    const amt = typeof r.monto === 'number' ? r.monto : 0;
    if (!m.has(cat)) {
      m.set(cat, { total: amt, count: 1 });
    } else {
      const prev = m.get(cat);
      m.set(cat, { total: prev.total + amt, count: prev.count + 1 });
    }
    return m;
  }, new Map());

  // Convertir a array y ordenar de mayor a menor por total
  const arr = Array.from(map.entries()).map(([categoria, data]) => ({
    categoria,
    total: data.total,
    count: data.count
  }));

  arr.sort((a, b) => b.total - a.total);

  return arr;
}
