/**
 * data/loader.js
 * Normaliza y valida un arreglo de registros.
 *
 * Cada registro válido debe tener:
 *  - categoria: string (no vacío)
 *  - monto: number >= 0
 *
 * Exporta:
 *  - normalize(records): devuelve un nuevo array con objetos {categoria, monto}
 *
 * No muta el array de entrada ni sus objetos.
 */

export function normalize(records) {
  if (!Array.isArray(records)) {
    throw new TypeError('El dataset debe ser un arreglo de registros.');
  }

  // Creamos un nuevo array con los registros válidos (o lanzar error si hay entradas inválidas).
  const normalized = records.map((rec, idx) => {
    // chequeos básicos de existencia
    if (rec == null || typeof rec !== 'object') {
      throw new TypeError(`Registro en índice ${idx} inválido: debe ser un objeto.`);
    }

    const { categoria, monto } = rec;

    // Validar categoría
    if (typeof categoria !== 'string') {
      throw new TypeError(`Registro ${idx}: 'categoria' debe ser string.`);
    }
    const catTrim = categoria.trim();
    if (catTrim.length === 0) {
      throw new TypeError(`Registro ${idx}: 'categoria' no debe estar vacío.`);
    }

    // Validar monto
    // permitimos números o strings numéricos; pero rechazamos NaN y negativos.
    let num = monto;
    if (typeof num === 'string') {
      // intentar parsear
      const parsed = Number(num.replace(/,/g, '')); // eliminar comas si las hubiera
      if (Number.isNaN(parsed)) {
        throw new TypeError(`Registro ${idx}: 'monto' no es un número válido.`);
      }
      num = parsed;
    }
    if (typeof num !== 'number' || Number.isNaN(num)) {
      throw new TypeError(`Registro ${idx}: 'monto' debe ser number.`);
    }
    if (num < 0) {
      throw new RangeError(`Registro ${idx}: 'monto' debe ser >= 0.`);
    }

    // Devolvemos nuevo objeto (no mutamos el original). Normalizamos categoría a minúsculas trimmed.
    return {
      categoria: catTrim.toLowerCase(),
      monto: num
    };
  });

  // dataset vacío está permitido (no se lanza error); se retorna array vacío.
  return normalized;
}
