// The one short film of the home page (v10.1): the red and the blue line draw themselves from the first service to the last,
// so the eye takes the order of a launch. Loaded when the services come near the window; kit/film.js plays it.
import { films, strip } from './kit/film.js';

export function init() {
  const bridge = document.querySelector('.sv__bridge');
  if (bridge && matchMedia('(min-width: 1100px)').matches) films(document.querySelector('.svs'), [strip(bridge, 2400)]);
}
