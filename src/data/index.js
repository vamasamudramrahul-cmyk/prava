import { groups } from './groups.js';
import { actions } from './actions.js';
import { forms } from './forms.js';
import { feedback } from './feedback.js';
import { navigation } from './navigation.js';
import { overlays } from './overlays.js';
import { display } from './display.js';
import { layout } from './layout.js';
import { foundations } from './foundations.js';
import { patterns } from './patterns.js';
import { gridLessons, formsGuides, codeLessons, markdownLessons, viewportLessons, themeLessons, mediaLessons, monacoLessons, markdownCssLesson } from './more.js';

const byGroup = {
  feedback, navigation, overlays, patterns,
  actions: [...actions, ...mediaLessons],
  forms: [...forms, codeLessons[1], ...monacoLessons, ...formsGuides],
  display: [...display, ...gridLessons, codeLessons[0], ...markdownLessons, markdownCssLesson],
  layout: [...layout, ...viewportLessons],
  foundations: [...foundations, ...themeLessons]
};

export const catalog = groups.map((g) => ({ ...g, elements: byGroup[g.id].map((e) => ({ ...e, group: g.id })) }));
export const allElements = catalog.flatMap((g) => g.elements);
export const findGroup = (id) => catalog.find((g) => g.id === id);
