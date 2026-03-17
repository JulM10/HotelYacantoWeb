const todasLasImagenes = import.meta.glob(
  '../assets/image/habitaciones/**/*.webp',
  { eager: true, import: 'default' }
);

/**
 * Devuelve un array de imágenes para una habitación específica.
 * @param {string|number} idHabitacion - Ej: "4 alta", "23", 1
 * @returns {string[]} Array de URLs de imágenes
 */
export function getImagenesPorHabitacion(idHabitacion) {
  const carpeta = `/${idHabitacion}/`;
  return Object.entries(todasLasImagenes)
    .filter(([path]) => path.includes(carpeta))
    .map(([_, img]) => img);
}