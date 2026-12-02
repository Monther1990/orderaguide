// Topic registry. One entry per composition; ids are stable (app.area.topic) — never rename them.
// Each area folder exports { area, topics }. Order here = order of the groups in the panel.
import * as inventory from './admin/inventory/index.js';

const MODULES = [
  ['admin', inventory],
];

export const AREAS = Object.fromEntries(MODULES.map(([app, m]) => [`${app}.${m.area.id}`, m.area]));
export const topics = MODULES.flatMap(([, m]) => m.topics);
