/**
 * Client-only mapping of generated editorial photograph paths.
 * Kept separate from travelData.ts so server.ts can import fare config cleanly.
 */

export const HERO_IMAGE_PATH = '/src/assets/images/hero_india_highway_1798260200753.jpg';
export const ROUTE_AGRA_IMAGE_PATH = '/src/assets/images/route_taj_agra_1798260202952.jpg';

export const SPIRITUAL_IMAGE_MAP: Record<string, string> = {
  varanasi: '/src/assets/images/spiritual_varanasi_1798260199277.jpg',
  ayodhya: '/src/assets/images/spiritual_ayodhya_1798260202716.jpg',
  haridwar: '/src/assets/images/spiritual_haridwar_rishikesh_1798260202900.jpg',
  amritsar: '/src/assets/images/spiritual_amritsar_1798260203362.jpg',
};
