/**
 * Content for the Codea FR8 module pages (/solutions/<slug>/).
 * Facts come from the old site's FR8, WMS, CFS, dispatch and FTZ pages and the FR8 brochure.
 * Screen data in mock-ups is illustrative sample data.
 */
import type { Screen } from './fr8';

/** photo: optional image (path under src/assets/images/) shown behind the tab's screen illustration */
export type Group = { id: string; label: string; icon: string; title: string; text: string; points: string[]; screen: Screen; photo?: string };
export type Module = {
  slug: string;
  name: string;            // short name, used in breadcrumbs and cross-links
  icon: string;
  seoTitle: string;
  description: string;
  title: string;           // H1
  lead: string;
  audience: string[];
  hero: Screen;
  heroNote: { icon: string; title: string; text: string };
  groups: Group[];
  highlights: { icon: string; title: string; text: string }[];
  steps: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  caseStudies: string[];   // slugs from site.ts
  article?: { tag: string; title: string; href: string };
  extend?: { icon: string; title: string; text: string; href: string };
  interests: string[];     // demo form modules ticked by default
};

const u = (path: string) => `fr8.codeatech.com/${path}`;

export const fr8Modules: Module[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'freight-forwarding-software',
    name: 'Freight forwarding',
    icon: 'ship',
    seoTitle: 'Freight forwarding software for air and sea freight | Codea FR8',
    description: 'Codea FR8 freight forwarding software runs air and sea export and import, consolidation, customs clearance and tracking in one system, for freight forwarders and NVOCCs.',
    title: 'Freight forwarding software for air and sea, export and import',
    lead: 'Codea FR8 runs air and sea forwarding from freight quote to final invoice. Bookings, waybills, bills of lading, consolidation, customs and tracking share one record, for forwarders and NVOCCs alike.',
    audience: ['Freight forwarders', 'NVOCCs', 'Forwarding agents', 'Freight brokers', 'Cargo consolidators', 'Couriers', 'Customs house agents'],
    hero: { url: u('forwarding'), title: 'Shipments', meta: 'This week', kpis: [
      { label: 'BLs issued', value: '148', note: '+9' }, { label: 'AWBs issued', value: '212', note: '+14' }, { label: 'Load plans', value: '37', note: '4 pending', down: true } ],
      head: ['Ref', 'Route', 'Mode', 'Status'], rows: [
      ['HBL-0318', 'NYC → COK', 'Sea', 'info:At sea'], ['HAWB-7781', 'LHR → JFK', 'Air', 'ok:Delivered'],
      ['HBL-0322', 'DOH → ADL', 'Sea', 'warn:Customs'], ['HAWB-7790', 'COK → DXB', 'Air', 'gray:Booked'] ] },
    heroNote: { icon: 'file-check', title: 'House BL issued', text: 'HBL-0318 · sent to consignee' },
    groups: [
      { id: 'air-export', label: 'Air export', icon: 'plane-takeoff', photo: 'photos/fr8-air.jpg',
        title: 'Air export, from collection to delivery',
        text: 'Keep total control of air export: collect cargo from the shipper, issue the air waybill, clear customs and deliver at destination, with every step on one job.',
        points: ['Freight quote and rate management', 'Job creation and air waybill generation', 'Collection from the consignor\'s premises', 'Pre-alerts and in-transit tracking', 'Automated duty and tax calculation', 'Customs clearance and EDI', 'Invoices and purchase bills', 'Delivery to the consignee at destination'],
        screen: { url: u('air/export'), title: 'Air export jobs', meta: 'This week', head: ['HAWB', 'Route', 'Pieces', 'Status'], rows: [
          ['HAWB-7781', 'LHR → JFK', '14', 'ok:Delivered'], ['HAWB-7790', 'COK → DXB', '6', 'info:Pre-alert sent'], ['HAWB-7794', 'JFK → COK', '22', 'warn:Customs hold'], ['HAWB-7801', 'ADL → LHR', '3', 'gray:Booked'] ] } },
      { id: 'air-import', label: 'Air import', icon: 'plane-landing', photo: 'photos/fr8-air.jpg',
        title: 'Air import, from booking to the consignee\'s door',
        text: 'Cover every air import activity from the shipper to the consignee: booking, consolidation, arrival notices, warehouse storage, customs clearance and local delivery.',
        points: ['Import booking and job creation', 'Consolidation and master documents', 'Cargo arrival notices (CAN)', 'Delivery orders', 'Warehouse and barcode link', 'Local transport link', 'Customs EDI and import clearance', 'Delivery tracking at the consignee'],
        screen: { url: u('air/import'), title: 'Air arrivals', meta: 'Today', head: ['MAWB', 'Flight', 'Houses', 'Status'], rows: [
          ['176-48213301', 'EK 532', '5', 'ok:CAN sent'], ['098-55120744', 'AI 934', '3', 'info:At warehouse'], ['157-22018895', 'QR 516', '8', 'warn:Duty pending'], ['125-90031277', 'BA 117', '2', 'gray:Expected'] ] } },
      { id: 'sea-export', label: 'Sea export', icon: 'ship', photo: 'photos/fr8-sea.jpg',
        title: 'Sea export with consolidation and load planning',
        text: 'Run ocean export from rate and quote to bill of lading. Consolidate cargo, plan containers in 3D and keep customs, port handling and finance linked to every job.',
        points: ['Freight rate and quote management', 'CRM integration', 'Consolidation and B/L generation', '3D container visualization and selection', 'Container load plans and vessel schedules', 'Pre-alerts and cargo tracking', 'Port handling link', 'Customs clearance and EDI plug-ins'],
        screen: { url: u('sea/export'), title: 'Container load plan', meta: 'MSCU 482113 · 40\' HC', kpis: [
          { label: 'Volume used', value: '86%', note: '58.1 cbm' }, { label: 'Weight', value: '18.4 t', note: 'of 26.5 t' }, { label: 'Houses', value: '6', note: 'consolidated' } ],
          head: ['HBL', 'Shipper', 'Packages', 'Status'], rows: [
          ['HBL-0318', 'Atlantic Machinery', '24 crates', 'ok:Loaded'], ['HBL-0319', 'Harbor Foods', '60 cartons', 'ok:Loaded'], ['HBL-0320', 'Apex Imports', '12 pallets', 'info:Planned'] ] } },
      { id: 'sea-import', label: 'Sea import', icon: 'anchor', photo: 'photos/fr8-sea.jpg',
        title: 'Sea import with fewer calls and faster release',
        text: 'Give importers an efficient, cost-effective service. Master and house bills, arrival notices, delivery orders, clearance and local transport stay connected, so you can control costs and protect margins.',
        points: ['Sales-force management and order booking', 'Master bill of lading', 'Job creation and consolidation', 'Cargo arrival notices and delivery orders', 'Packing lists', 'Sea import clearance', 'Warehouse and local transport', 'Customs EDI and finance integration'],
        screen: { url: u('sea/import'), title: 'Arrivals', meta: 'Next 7 days', head: ['Container', 'Vessel', 'ETA', 'Status'], rows: [
          ['MAEU 771204', 'Maersk Kent', '09 Dec', 'warn:Customs'], ['CMAU 330918', 'CMA Rhone', '05 Dec', 'ok:Released'], ['MSCU 482113', 'MSC Aurora', '14 Dec', 'info:CAN scheduled'] ] } },
      { id: 'customs', label: 'Customs clearance', icon: 'stamp', photo: 'photos/logistics-port.jpg',
        title: 'Customs clearance for CHAs and shippers',
        text: 'Digitally manage the whole clearance process. File documents to any port from any customs location, with tariff listings, automatic duty calculation and verification before anything is submitted.',
        points: ['Air and sea, import and export clearance', 'Tariff and notification listing', 'Automatic duty calculation', 'Checklist and data verification before filing', 'CSV generation and data uploads', 'Standard forms, reports and letters', 'Real-time EDI interface', 'Linked to every forwarding module'],
        screen: { url: u('customs'), title: 'Clearance queue', meta: 'Today', head: ['Job', 'Type', 'Port', 'Status'], rows: [
          ['CHA-2207', 'Sea import', 'INCOK', 'ok:Filed'], ['CHA-2211', 'Air export', 'INCOK', 'info:Verifying'], ['CHA-2214', 'Sea export', 'INMAA', 'warn:Duty pending'], ['CHA-2216', 'Air import', 'INBLR', 'gray:Draft'] ] } },
    ],
    highlights: [
      { icon: 'users', title: 'For forwarders and NVOCCs', text: 'Both run their forwarding business on the same system.' },
      { icon: 'file-text', title: 'Documents from one booking', text: 'AWB, HAWB, BL, HBL and manifests in predefined formats.' },
      { icon: 'message-square', title: 'Automatic email and SMS', text: 'Every party is informed at each stage of the shipment.' },
      { icon: 'globe', title: 'Settle in any currency', text: 'Multiple currencies and tax rules, from booking to payment.' },
      { icon: 'calendar-clock', title: 'Schedules and tracking', text: 'Vessel sailing schedules, container tracking and domestic shipments.' },
      { icon: 'map-pin', title: 'Customer tracking website', text: 'Customers check status by BL, waybill or container number.' },
    ],
    steps: [
      { title: 'Quote', text: 'Rates and quotes from your rate tables.' },
      { title: 'Book', text: 'One job captures shipper, consignee and cargo.' },
      { title: 'Document', text: 'Waybills, BLs and manifests generated.' },
      { title: 'Clear', text: 'Customs filed with duty calculated.' },
      { title: 'Track', text: 'Milestones and notices sent automatically.' },
      { title: 'Invoice', text: 'Bill in any currency, at any stage.' },
    ],
    faq: [
      { q: 'Can we run air and sea freight in one system?', a: 'Yes. Air export, air import, sea export and sea import are all FR8 modules on one database, linked to customs, warehousing, transport and accounts.' },
      { q: 'Is it suitable for NVOCCs?', a: 'Yes. Both NVOCCs and freight forwarders use Codea FR8 to run their forwarding business.' },
      { q: 'Which documents does it generate?', a: 'Air waybills, house air waybills, master and house bills of lading, manifests, pre-alerts, cargo arrival notices, delivery orders, packing lists, container load plans, invoices and purchase bills, in predefined formats.' },
      { q: 'Does it handle customs filing?', a: 'Yes. The customs clearance module lets customs house agents and shippers file documents to any port from any customs location, with automatic duty calculation and a real-time EDI interface.' },
      { q: 'Can we start with just the air freight module?', a: 'Yes. Forwarders who need it can run an FR8 module, such as air export, on its own. It still integrates with the other FR8 modules.' },
      { q: 'Can customers track their own shipments?', a: 'Yes. Customers log in to a secure tracking website and search by their reference, house or master waybill, bill of lading, container number or date range.' },
    ],
    caseStudies: ['nova-cfs'],
    interests: ['Air freight', 'Sea freight', 'Customs clearance'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'warehouse-management-system',
    name: 'Warehouse management',
    icon: 'warehouse',
    seoTitle: 'Warehouse management system (WMS) software | Codea FR8',
    description: 'Codea FR8 WMS is a real-time warehouse management system for warehouse providers, 3PLs, distributors and manufacturers: receiving, put-away, lot and batch control, picking, dispatch and billing.',
    title: 'Warehouse management system for real-time inventory control',
    lead: 'Codea FR8 WMS organizes inventory, orders, shipments and workflow for warehouse providers, 3PLs, distributors and manufacturers. Receive at the dock, store, pick and dispatch, then invoice from the same system.',
    audience: ['Warehouse providers', '3PL companies', 'Distributors', 'Manufacturers', 'Freight forwarders', 'CFS operators'],
    hero: { url: u('wms'), title: 'Warehouse WH-2', meta: 'Live', kpis: [
      { label: 'Utilization', value: '82%', note: '+4%' }, { label: 'Open orders', value: '64', note: '12 urgent', down: true }, { label: 'Pick accuracy', value: '99.4%', note: '+0.2' } ],
      head: ['Barcode', 'Item', 'Bin', 'Action'], rows: [
      ['890123450012', 'Pallet · auto parts', 'A-14-03', 'ok:Put away'], ['890123450021', 'Carton · textiles', 'C-02-11', 'info:Picked'],
      ['890123450038', 'Drum · chemicals', 'H-01-02', 'warn:Hold'], ['890123450041', 'Pallet · tiles', 'B-07-01', 'gray:Receiving'] ] },
    heroNote: { icon: 'scan-line', title: 'Pallet received', text: 'Dock 3 · 1.2 × 1.0 × 1.4 m · 640 kg' },
    groups: [
      { id: 'receive', label: 'Receiving', icon: 'package-open',
        title: 'Receive and put away with full visibility',
        text: 'Receive goods at your docks, scan them in and put them away, with inventory tracked in real time from the moment cargo enters the warehouse.',
        points: ['Receive goods at your docks', 'Barcode scanning', 'Put-away to locations', 'Real-time inventory tracking', 'Notifications and alerts', 'Warehouse mobile app'],
        screen: { url: u('wms/receiving'), title: 'Inbound', meta: 'Today', head: ['Receipt', 'Customer', 'Units', 'Status'], rows: [
          ['GRN-1042', 'Apex Imports', '24 pallets', 'ok:Put away'], ['GRN-1043', 'Harbor Foods', '310 cartons', 'info:Scanning'], ['GRN-1044', 'Malabar Eng.', '6 crates', 'gray:At dock'] ] } },
      { id: 'inventory', label: 'Inventory control', icon: 'boxes',
        title: 'Inventory control that fits how you store',
        text: 'Rich support for lot and batch control, non-standard units of measure and expiry dates, with a zone model that maps one location to several zone types for precise control.',
        points: ['Lot and batch control', 'Non-standard units of measure', 'Expiry-date management', 'One location mapped to many zone types', 'Rules engine for flexible configuration', 'Foreign trade zone inventory'],
        screen: { url: u('wms/inventory'), title: 'Stock by batch', meta: 'SKU HF-2210', head: ['Batch', 'Bin', 'Qty', 'Expiry'], rows: [
          ['B-24118', 'C-02-11', '140 ctn', 'warn:21 days'], ['B-24131', 'C-02-12', '310 ctn', 'ok:96 days'], ['B-24140', 'C-03-01', '85 ctn', 'ok:140 days'] ] } },
      { id: 'pick', label: 'Picking & dispatch', icon: 'route',
        title: 'Picking and dispatch, your way',
        text: 'Release orders in waves, waveless or both, and configure pick routes and strategies to suit each operation. Loading, shipping documents and transport follow straight on.',
        points: ['Wave, waveless or combined order release', 'Configurable pick routes and strategies', 'Order picking, loading and shipping', 'Withdrawal receipts and shipping documents', 'Bills of lading', 'Linked to transport and dispatch'],
        screen: { url: u('wms/picking'), title: 'Pick wave 14', meta: '38 lines', head: ['Order', 'Lines', 'Zone', 'Status'], rows: [
          ['SO-8812', '12', 'A', 'ok:Picked'], ['SO-8815', '9', 'C', 'info:Picking'], ['SO-8817', '17', 'A, H', 'gray:Released'] ] } },
      { id: 'billing', label: 'Billing & reports', icon: 'receipt',
        title: 'Bill storage and handling without the spreadsheet',
        text: 'Track inventory, shipping, receiving, labor, rates and billing in one place, then generate invoices and transfer them to your accounting software.',
        points: ['Rates and billing', 'Invoice generation', 'Transfer to your accounting software', 'Labor tracking', 'Inventory, shipping and receiving reports', 'Integration from BI to AI'],
        screen: { url: u('wms/billing'), title: 'Storage billing', meta: 'November', head: ['Customer', 'Pallet days', 'Handling', 'Status'], rows: [
          ['Apex Imports', '2,410', '$1,880', 'ok:Invoiced'], ['Harbor Foods', '1,976', '$2,140', 'info:Draft'], ['Malabar Eng.', '640', '$420', 'gray:Open'] ] } },
      { id: 'automation', label: 'RTLS & dimensioners', icon: 'scan-line',
        title: 'Automation on the warehouse floor',
        text: 'Automated dimensioners capture the weight and volume of pallets, parcels and cargo using non-proprietary scales, cameras and 3D scanners. IoT-based RTLS locates people and assets in real time.',
        points: ['Weight, dimensions and photos captured', 'Non-proprietary scales, cameras and 3D scanners', 'Works with your existing warehouse apps', 'Little or no learning curve', 'Locate employees and assets with RTLS', 'Alerts that improve workforce safety'],
        screen: { url: u('wms/dimensioner'), title: 'Dimensioner · Dock 3', meta: 'Live', head: ['Item', 'Dims (cm)', 'Weight', 'Status'], rows: [
          ['PLT-5531', '120×100×140', '640 kg', 'ok:Captured'], ['PCL-0921', '60×40×35', '18 kg', 'ok:Captured'], ['PLT-5532', '120×80×110', '—', 'info:Scanning'] ] } },
    ],
    highlights: [
      { icon: 'settings-2', title: 'Configured, not customized', text: 'Robust configuration parameters deliver an out-of-the-box fit and avoid costly customization.' },
      { icon: 'activity', title: 'Real-time tracking', text: 'Maximum visibility and control over inventory.' },
      { icon: 'layers', title: 'Fully scalable', text: 'Grows with your volume and operations.' },
      { icon: 'link', title: 'Connected to FR8', text: 'Works with forwarding, CFS, transport and accounts.' },
    ],
    steps: [
      { title: 'Receive', text: 'Goods scanned in at the dock.' },
      { title: 'Store', text: 'Put away by zone, lot and batch.' },
      { title: 'Pick', text: 'Waves and pick routes you configure.' },
      { title: 'Dispatch', text: 'Loading, documents and transport.' },
      { title: 'Invoice', text: 'Storage and handling billed.' },
    ],
    faq: [
      { q: 'Who is Codea FR8 WMS for?', a: 'Warehouse providers, third-party logistics companies, distributors and manufacturers, as well as freight forwarders and CFS operators who run their own warehouses.' },
      { q: 'Will we need customization?', a: 'Usually not. Robust configuration parameters and a rules engine give built-in flexibility, so the WMS fits most operations out of the box.' },
      { q: 'Does it handle lots, batches and expiry dates?', a: 'Yes, along with non-standard units of measure and a zone model where one location can belong to several zone types.' },
      { q: 'Which picking strategies are supported?', a: 'Wave, waveless or combined order release, with configurable pick routes and multiple order-picking strategies.' },
      { q: 'Can it send invoices to our accounting software?', a: 'Yes. FR8 generates invoices and can transfer them to your accounting software for book-keeping.' },
      { q: 'What hardware do dimensioners need?', a: 'FR8 works with non-proprietary scales, cameras and 3D scanners to capture weight, dimensions and photos of your freight.' },
    ],
    caseStudies: ['nova-cfs'],
    interests: ['Warehouse', 'Foreign trade zones', 'Transport & dispatch'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'transportation-management-system',
    name: 'Transportation & dispatch',
    icon: 'truck',
    seoTitle: 'Transportation management and dispatch software (TMS) | Codea FR8',
    description: 'Codea FR8 transportation and dispatch software plans trips and routes, allocates vehicles, trailers and drivers, and tracks pickup to delivery, integrated with warehousing, forwarding and accounts.',
    title: 'Transportation and dispatch software that plans every trip',
    lead: 'Plan bookings and routes, allocate vehicles, trailers and drivers, and follow every delivery to the door. Codea FR8 transport and dispatch works hand in hand with warehousing, forwarding and accounts.',
    audience: ['Transport companies', 'Freight forwarders', 'Couriers', 'Distribution companies', 'Warehouse providers', 'CFS operators'],
    hero: { url: u('dispatch'), title: 'Dispatch board', meta: '96 trips today', kpis: [
      { label: 'On time', value: '91', note: 'of 96' }, { label: 'En route', value: '23', note: 'live' }, { label: 'Unassigned', value: '2', note: 'needs driver', down: true } ],
      head: ['Trip', 'Driver', 'Route', 'Status'], rows: [
      ['TRP-5520', 'R. Menon', 'CFS → WH-2', 'info:En route'], ['TRP-5521', 'S. Nair', 'Port → CFS', 'ok:Delivered'],
      ['TRP-5524', 'A. Joseph', 'WH-2 → Client', 'gray:Assigned'], ['TRP-5527', 'Unassigned', 'CFS → Port', 'coral:Needs driver'] ] },
    heroNote: { icon: 'message-square', title: 'SMS sent to consignee', text: 'TRP-5520 · arriving in 25 min' },
    groups: [
      { id: 'plan', label: 'Planning', icon: 'map',
        title: 'Plan routes around distance, priority and deadline',
        text: 'Turn bookings into trips. The dispatch planner optimizes route schedules and lets you schedule appointments and deliveries, with containers and warehouse slots allocated as you go.',
        points: ['Bookings and trip planning', 'Route schedules by distance, priority and deadline', 'Appointment and delivery scheduling', 'Container allocation', 'Warehouse allocation', 'Load planning and cost by region'],
        screen: { url: u('dispatch/plan'), title: 'Route plan', meta: 'Tomorrow · Zone South', head: ['Stop', 'Customer', 'Window', 'Priority'], rows: [
          ['1', 'Harbor Foods', '08:00–10:00', 'coral:High'], ['2', 'Apex Imports', '10:30–12:00', 'info:Normal'], ['3', 'Malabar Eng.', '13:00–15:00', 'info:Normal'], ['4', 'WH-2 return', '16:00', 'gray:Low'] ] } },
      { id: 'fleet', label: 'Vehicles & drivers', icon: 'users',
        title: 'The right vehicle and driver for every job',
        text: 'Manage vehicles, trailers and drivers in one place. Assign a vehicle or employee to a customer automatically and give every driver a daily task list on their phone.',
        points: ['Vehicle and trailer management', 'Automatic vehicle and driver assignment', 'Daily task lists for drivers', 'Driver activity management', 'Driver mobile app', 'Customers, carriers and consignors in one place'],
        screen: { url: u('dispatch/drivers'), title: 'Drivers today', meta: '28 on shift', head: ['Driver', 'Vehicle', 'Trips', 'Status'], rows: [
          ['R. Menon', 'KL-07 4421', '4', 'info:On trip'], ['S. Nair', 'KL-07 1180', '5', 'ok:Available'], ['A. Joseph', 'KL-41 9003', '3', 'gray:Break'] ] } },
      { id: 'execute', label: 'Pickup to delivery', icon: 'navigation',
        title: 'Pickup to delivery, with everyone informed',
        text: 'Follow every stop from pickup to delivery. SMS and email updates keep customers and staff informed, and office teams can reach drivers in the field easily.',
        points: ['Pickup, stops and delivery', 'Inland movement management', 'Container dispatch: order, load and air', 'SMS and email updates for every stakeholder', 'Easy contact between office and field staff', 'Monitor and control services performed'],
        screen: { url: u('dispatch/TRP-5520'), title: 'Trip TRP-5520', meta: 'R. Menon · KL-07 4421', head: ['Stop', 'Place', 'Time', ''], rows: [
          ['Pickup', 'CFS bay 4', '09:12', 'ok:Done'], ['Gate out', 'CFS', '09:31', 'ok:Done'], ['Drop', 'Warehouse WH-2', 'ETA 10:05', 'info:En route'] ] } },
      { id: 'bill', label: 'Billing & reports', icon: 'receipt',
        title: 'Every trip billed, every cost visible',
        text: 'Transport is integrated with accounting, so service charges flow straight to invoices, and reporting gives a complete view of operations.',
        points: ['Integrated with accounting', 'Service charge management', 'Charges flow straight to invoices', 'Reporting across the whole operation', 'Cost management by region', 'Linked to warehouse and forwarding jobs'],
        screen: { url: u('dispatch/reports'), title: 'Trips by customer', meta: 'This month', head: ['Customer', 'Trips', 'Revenue', 'Status'], rows: [
          ['Harbor Foods', '142', '$18.4k', 'ok:Invoiced'], ['Apex Imports', '96', '$12.1k', 'info:Draft'], ['Malabar Eng.', '38', '$5.2k', 'gray:Open'] ] } },
    ],
    highlights: [
      { icon: 'fuel', title: 'Lower fuel costs', text: 'Drivers get optimal routes and schedules.' },
      { icon: 'trending-up', title: 'More done with the same team', text: 'Fewer people can provide the same level of service.' },
      { icon: 'smile', title: 'Happier customers', text: 'Timely deliveries with updates by SMS and email.' },
      { icon: 'link', title: 'Connected to FR8', text: 'Aligned with warehousing, forwarding and shipments.' },
    ],
    steps: [
      { title: 'Book', text: 'Orders and bookings captured.' },
      { title: 'Plan', text: 'Routes by distance, priority and deadline.' },
      { title: 'Assign', text: 'Vehicle, trailer and driver allocated.' },
      { title: 'Pick up', text: 'Driver app updates each stop.' },
      { title: 'Deliver', text: 'Customer notified by SMS or email.' },
      { title: 'Invoice', text: 'Charges flow to accounts.' },
    ],
    faq: [
      { q: 'Does it work with our warehouse and forwarding operations?', a: 'Yes. Transport and dispatch is part of Codea FR8 and is aligned with the warehousing, freight forwarding and shipment modules, as well as accounts.' },
      { q: 'How are routes planned?', a: 'The dispatch planner optimizes route schedules based on distance, priorities and deadlines, and you can schedule appointments and deliveries.' },
      { q: 'Is there an app for drivers?', a: 'Yes. Drivers get daily task lists and update trips from the FR8 driver app.' },
      { q: 'Can customers be notified automatically?', a: 'Yes. FR8 sends SMS and email updates so every stakeholder stays informed.' },
      { q: 'Does it handle containers?', a: 'Yes, including container allocation, inland movement and container dispatch.' },
      { q: 'What about fleet maintenance?', a: 'Add Codea iFleet for maintenance, parts, work orders and fuel management.' },
    ],
    caseStudies: ['nova-cfs'],
    extend: { icon: 'gauge', title: 'Codea iFleet fleet management', text: 'Maintenance, parts, work orders and fuel for your vehicles.', href: '/solutions/fleet-management-software/' },
    interests: ['Transport & dispatch', 'Warehouse'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'container-freight-station-software',
    name: 'Container freight station',
    icon: 'container',
    seoTitle: 'Container freight station (CFS) software | Codea FR8',
    description: 'Codea FR8 CFS software automates container freight stations from arrival to release: inspection, yard, stuffing and de-stuffing, auctions, bonded cargo, billing and a complete audit trail.',
    title: 'Container freight station software, from gate-in to release',
    lead: 'Codea FR8 automates the station from the moment a container arrives. Imports, exports, yard, warehouse, auctions and billing run in one system, with a complete audit trail on every container.',
    audience: ['CFS operators', 'Ports and terminals', 'Freight forwarders', 'NVOCCs', 'Importers and exporters'],
    hero: { url: u('cfs'), title: 'CFS yard', meta: '342 containers', kpis: [
      { label: 'To de-stuff', value: '18', note: '6 today' }, { label: 'Stuffing', value: '11', note: 'export' }, { label: 'Free time ending', value: '7', note: 'next 48h', down: true } ],
      head: ['Container', 'Consignee', 'Stage', 'Status'], rows: [
      ['TGHU 551902', 'Apex Imports', 'Inspection', 'warn:Hold'], ['SEGU 778134', 'Harbor Foods', 'De-stuffing', 'info:In progress'],
      ['MSCU 482113', 'Malabar Eng.', 'Yard B-04', 'ok:Cleared'], ['CMAU 330918', 'Delta Retail', 'Gate-in', 'gray:Arrived'] ] },
    heroNote: { icon: 'container', title: 'Container de-stuffed', text: 'MSCU 482113 · CFS bay 4' },
    groups: [
      { id: 'arrival', label: 'Arrival & inspection', icon: 'scan-search',
        title: 'Know the status of every container, at every stage',
        text: 'From the moment an import container arrives, FR8 manages inventory by status at each operational level, until the cargo reaches the distribution centre. Receipt and unpack information is consolidated for reporting to Customs.',
        points: ['Container arrival at the station', 'Container and cargo inspection', 'Status-based inventory management', 'House B/L management', 'Receipt and unpack data for Customs', 'Terminal operations handling'],
        screen: { url: u('cfs/arrivals'), title: 'Gate-in today', meta: '24 containers', head: ['Container', 'HBLs', 'Inspection', 'Status'], rows: [
          ['TGHU 551902', '3', 'Required', 'warn:Hold'], ['CMAU 330918', '1', 'Not required', 'ok:To yard'], ['HLXU 220187', '5', 'Done', 'info:To de-stuff'] ] } },
      { id: 'yard', label: 'Yard & warehouse', icon: 'container',
        title: 'Use your yard, space and equipment to the full',
        text: 'Manage containers in the yard and optimize moves based on operational and business factors. Several staff can unpack a single container, and stuffing, de-stuffing and storage are recorded as they happen.',
        points: ['Yard management with optimized moves', 'Container warehousing', 'Stuffing, de-stuffing and devanning', 'Several staff can unpack one container', 'Bonded cargo management', 'Container servicing and maintenance'],
        screen: { url: u('cfs/yard'), title: 'Yard map', meta: 'Block B', kpis: [
          { label: 'Occupancy', value: '78%', note: 'block B' }, { label: 'Moves today', value: '64', note: '+12' }, { label: 'Empties', value: '5', note: 'to return' } ],
          head: ['Slot', 'Container', 'Size', 'Status'], rows: [
          ['B-04-2', 'MSCU 482113', '40\' HC', 'ok:Cleared'], ['B-04-3', 'SEGU 778134', '20\'', 'info:De-stuffing'], ['B-05-1', 'TGHU 551902', '40\'', 'warn:Hold'] ] } },
      { id: 'release', label: 'Release & dispatch', icon: 'truck',
        title: 'Clear, release and move containers without delays',
        text: 'Clear containers from the station and manage devanning and returns, inland movements, stops and dispatch, with load planning and cost management by region.',
        points: ['Container clearance and release', 'Devanning and return management', 'Container dispatch: order, load and air', 'Inland movement and stop management', 'Driver activity management', 'Load planning and cost by region'],
        screen: { url: u('cfs/release'), title: 'Release queue', meta: 'Today', head: ['Container', 'Consignee', 'Docs', 'Status'], rows: [
          ['MSCU 482113', 'Malabar Eng.', 'Complete', 'ok:Released'], ['CMAU 330918', 'Delta Retail', 'DO pending', 'warn:Waiting'], ['SEGU 778134', 'Harbor Foods', 'Complete', 'info:Scheduled'] ] } },
      { id: 'aux', label: 'Auctions & auxiliary', icon: 'gavel',
        title: 'Auctions, equipment and stores in the same system',
        text: 'Run the auxiliary side of the station alongside operations: the auction process, equipment control, stores and spares, and fuel pump management, with MIS reports for decision support.',
        points: ['Auction process', 'Equipment control', 'Stores and spares management', 'Fuel pump management', 'Detailed MIS reports', 'Decision support for management'],
        screen: { url: u('cfs/equipment'), title: 'Equipment', meta: 'Today', head: ['Unit', 'Type', 'Hours', 'Status'], rows: [
          ['RS-02', 'Reach stacker', '6.5', 'ok:In use'], ['FL-11', 'Forklift 5 t', '4.0', 'ok:In use'], ['RS-04', 'Reach stacker', '0', 'warn:Service due'] ] } },
      { id: 'billing', label: 'Billing & audit', icon: 'receipt',
        title: 'Bill every service, prove every charge',
        text: 'Service charges, invoices and customer and vendor communication come from the operational record. A complete audit trail on every container gives importers the information they need to improve their costs.',
        points: ['Service charge management', 'Invoice and bill generation', 'Customer and vendor communication', 'Finance integration', 'Complete audit trail on every container', 'Information importers can act on'],
        screen: { url: u('cfs/billing'), title: 'Charges · TGHU 551902', meta: 'Apex Imports', head: ['Service', 'Basis', 'Amount', 'Status'], rows: [
          ['Storage', '6 days', '$420', 'ok:Billed'], ['Inspection', 'Per container', '$85', 'ok:Billed'], ['Handling', '3 HBLs', '$150', 'info:Draft'] ] } },
    ],
    highlights: [
      { icon: 'history', title: 'Complete audit trail', text: 'Every container, through the station and the chain.' },
      { icon: 'clock', title: 'Measurable time savings', text: 'Data consolidated for reporting receipt and unpack to Customs.' },
      { icon: 'maximize', title: 'Make the most of your site', text: 'Use existing infrastructure, space and equipment optimally.' },
      { icon: 'link', title: 'Port to distribution centre', text: 'Status-based inventory from arrival until delivery.' },
    ],
    steps: [
      { title: 'Arrive', text: 'Gate-in and arrival recorded.' },
      { title: 'Inspect', text: 'Container and cargo checked.' },
      { title: 'Store', text: 'Yard slot or warehouse location.' },
      { title: 'De-stuff', text: 'Several staff can work one box.' },
      { title: 'Release', text: 'Cleared and dispatched.' },
      { title: 'Bill', text: 'Charges invoiced from operations.' },
    ],
    faq: [
      { q: 'What does Codea FR8 CFS cover?', a: 'The full station: imports, exports, warehouse and yard management and the auction process, plus equipment control, stores and spares, fuel pump and bonded cargo management, with MIS reports.' },
      { q: 'Does it help with Customs reporting?', a: 'Yes. FR8 consolidates receipt and unpack information so you can report it to Customs, which saves time at busy, congested ports.' },
      { q: 'Can more than one person unpack a container?', a: 'Yes. From the moment an import container arrives, FR8 lets multiple staff unpack a single container.' },
      { q: 'Is there an audit trail?', a: 'Yes. Every container has a complete audit trail in the station and throughout the chain.' },
      { q: 'Does it handle foreign trade zone cargo?', a: 'Yes. The FR8 foreign trade zone module receives items from the CFS or any other source, alongside warehouse and CFS stock.' },
      { q: 'Who uses Codea FR8 CFS?', a: 'Container freight station operators such as Nova Container Freight Station, which runs air and sea freight, transport, warehouse, foreign trade zone and CFS operations on Codea FR8.' },
    ],
    caseStudies: ['nova-cfs'],
    article: { tag: 'Article', title: 'Container freight station management: 9 features that cut demurrage risk and billing leaks', href: '/insights/blog/' },
    interests: ['CFS', 'Warehouse', 'Transport & dispatch', 'Foreign trade zones'],
  },
];
