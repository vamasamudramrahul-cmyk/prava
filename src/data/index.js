import { groups } from './groups.js';
import { actions } from './actions.js';
import { forms } from './forms.js';
import { feedback } from './feedback.js';
import { navigation } from './navigation.js';
import { overlays } from './overlays.js';
import { display } from './display.js';
import { layout } from './layout.js';

const byGroup = { actions, forms, feedback, navigation, overlays, display, layout };

export const catalog = groups.map((g) => ({ ...g, elements: byGroup[g.id].map((e) => ({ ...e, group: g.id })) }));
export const allElements = catalog.flatMap((g) => g.elements);
export const findGroup = (id) => catalog.find((g) => g.id === id);
