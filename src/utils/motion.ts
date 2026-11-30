import { reducedMotion } from '../styles/global.css';

/** the reader asked the system for less motion; at build time there is no reader, so no */
export const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia(reducedMotion).matches;
