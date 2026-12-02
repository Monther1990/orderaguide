// Topic registry SOURCE (authoring). One entry per composition; ids are stable — never rename them.
// scripts/build-registry.mjs turns this into the slim index.js the panel loads (run by npm run build/dev).
// Each area folder exports { area, topics }. Order here = order of the groups in the panel.
import * as dashboard from './admin/dashboard/index.js';
import * as orders from './admin/orders/index.js';
import * as menu from './admin/menu/index.js';
import * as tables from './admin/tables/index.js';
import * as curbside from './admin/curbside/index.js';
import * as inventory from './admin/inventory/index.js';
import * as team from './admin/team/index.js';
import * as shifts from './admin/shifts/index.js';
import * as analytics from './admin/analytics/index.js';
import * as accounting from './admin/accounting/index.js';
import * as performance from './admin/performance/index.js';
import * as expenses from './admin/expenses/index.js';
import * as reports from './admin/reports/index.js';
import * as credit from './admin/credit/index.js';
import * as reservations from './admin/reservations/index.js';
import * as refunds from './admin/refunds/index.js';
import * as feedback from './admin/feedback/index.js';
import * as offers from './admin/offers/index.js';
import * as loyalty from './admin/loyalty/index.js';
import * as settings from './admin/settings/index.js';
import * as zones from './admin/zones/index.js';
import * as launch from './admin/launch/index.js';
import * as onboarding from './admin/onboarding/index.js';
import * as posOrders from './pos/till-orders/index.js';
import * as posPayment from './pos/till-payment/index.js';
import * as posShift from './pos/till-shift/index.js';
import * as posExtras from './pos/till-extras/index.js';
import * as kdsTickets from './kds/tickets/index.js';
import * as kdsStation from './kds/station/index.js';
import * as waiterFloor from './waiter/floor/index.js';
import * as waiterOrdering from './waiter/ordering/index.js';
import * as waiterCalls from './waiter/guest-calls/index.js';
import * as waiterCars from './waiter/cars/index.js';
import * as waiterCollect from './waiter/collect/index.js';
import * as qrOrdering from './qr/guest-ordering/index.js';
import * as qrPaying from './qr/guest-paying/index.js';
import * as qrService from './qr/guest-service/index.js';
import * as roomRequests from './special-room/room-requests/index.js';
import * as roomStation from './special-room/room-station/index.js';

const MODULES = [
  ['admin', dashboard],
  ['admin', orders],
  ['admin', menu],
  ['admin', tables],
  ['admin', curbside],
  ['admin', inventory],
  ['admin', team],
  ['admin', shifts],
  ['admin', analytics],
  ['admin', expenses],
  ['admin', reports],
  ['admin', accounting],
  ['admin', credit],
  ['admin', performance],
  ['admin', reservations],
  ['admin', refunds],
  ['admin', feedback],
  ['admin', offers],
  ['admin', loyalty],
  ['admin', zones],
  ['admin', settings],
  ['admin', launch],
  ['admin', onboarding],
  ['pos', posShift],
  ['pos', posOrders],
  ['pos', posPayment],
  ['pos', posExtras],
  ['kds', kdsTickets],
  ['kds', kdsStation],
  ['waiter', waiterFloor],
  ['waiter', waiterOrdering],
  ['waiter', waiterCalls],
  ['waiter', waiterCars],
  ['waiter', waiterCollect],
  ['qr', qrOrdering],
  ['qr', qrPaying],
  ['qr', qrService],
  ['special-room', roomRequests],
  ['special-room', roomStation],
];

export const AREAS = Object.fromEntries(MODULES.map(([app, m]) => [`${app}.${m.area.id}`, m.area]));
export const topics = MODULES.flatMap(([, m]) => m.topics);
