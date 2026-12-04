/**
 * Content for the Codea FR8 Logistics ERP page (/solutions/logistics-erp/).
 * Sources: the old codeatechnologies.com FR8, WMS and CFS pages, and the Codea FR8 brochure PDF
 * (old-site-archive/assets/pdf/Codea-FR8-Brochure.pdf). Screen data in mock-ups is illustrative.
 */

/** Table cell shorthand: 'ok:Delivered' renders a status chip; anything else is plain text. */
export type Cell = string;
export const cell = (v: Cell, i: number) => {
  const m = v.match(/^(ok|info|warn|coral|gray):(.+)$/);
  return m ? { chip: m[1], text: m[2] } : { mono: i === 0, text: v };
};

export type Screen = {
  url: string;
  title: string;
  meta: string;
  kpis?: { label: string; value: string; note: string; down?: boolean }[];
  head: string[];
  rows: Cell[][];
};

/** Product brochure. TODO: replace with the new brochure when Codea supplies it (the current one has old contact details). */
export const brochure = { href: '/downloads/codea-fr8-brochure.pdf', size: 'PDF, 9.8 MB' };

/* ---------- who uses FR8 (drives the "I run a…" filter) ---------- */
export const roles = [
  { id: 'forwarder', label: 'Freight forwarder' },
  { id: 'nvocc', label: 'NVOCC' },
  { id: 'customs', label: 'Customs broker (CHA)' },
  { id: 'cfs', label: 'CFS operator' },
  { id: 'warehouse', label: 'Warehouse provider' },
  { id: 'transport', label: 'Transport company' },
  { id: 'courier', label: 'Courier or consolidator' },
] as const;
const ALL = roles.map((r) => r.id).join(' ');

/* ---------- platform map: every module around one database ---------- */
export const platform = [
  { id: 'air', icon: 'plane', name: 'Air freight', sub: 'Export and import, AWB, HAWB', for: 'forwarder customs courier', href: '#mod-air' },
  { id: 'sea', icon: 'ship', name: 'Sea freight', sub: 'Export and import, BL, HBL', for: 'forwarder nvocc customs', href: '#mod-sea' },
  { id: 'customs', icon: 'stamp', name: 'Customs clearance', sub: 'Filing, duty, EDI', for: 'customs forwarder nvocc courier', href: '#mod-customs' },
  { id: 'wms', icon: 'warehouse', name: 'Warehouse (WMS)', sub: 'Receipt, storage, picking', for: 'warehouse cfs forwarder', href: '#mod-wms' },
  { id: 'tms', icon: 'truck', name: 'Transport & dispatch', sub: 'Trips, drivers, routes', for: 'transport warehouse cfs forwarder courier', href: '#mod-tms' },
  { id: 'cfs', icon: 'container', name: 'Container freight station', sub: 'Yard, stuffing, de-stuffing', for: 'cfs', href: '#mod-cfs' },
  { id: 'track', icon: 'map-pin', name: 'Cargo tracking', sub: 'Customer web access', for: ALL, href: '#mod-track' },
  { id: 'rates', icon: 'tags', name: 'Rates, quotes & CRM', sub: 'Freight rates to bookings', for: 'forwarder nvocc courier', href: '#more' },
  { id: 'ftz', icon: 'landmark', name: 'Foreign trade zones', sub: 'FTZ inventory for U.S. Customs', for: 'warehouse cfs', href: '#more' },
  { id: 'acct', icon: 'receipt', name: 'Accounting & billing', sub: 'Multi-tier, multi-currency', for: ALL, href: '#more' },
  { id: 'mobile', icon: 'smartphone', name: 'Mobile apps', sub: 'Warehouse and driver', for: 'warehouse transport cfs', href: '#more' },
  { id: 'mis', icon: 'chart-column', name: 'Reports & MIS', sub: 'Statutory to management', for: ALL, href: '#more' },
];

/* ---------- module deep dives ---------- */
export const modules: {
  id: string; icon: string; eyebrow: string; title: string; text: string; points: string[];
  link?: { label: string; href: string }; screen: Screen;
}[] = [
  {
    id: 'air', icon: 'plane', eyebrow: 'Air freight',
    title: 'Air export and import, from collection to delivery',
    text: 'Create the job, issue the air waybill and track the shipment in one place. Pre-alerts, cargo arrival notices and delivery orders come from the same record, and duty and tax are calculated automatically.',
    points: ['Job creation, AWB and HAWB generation', 'Consolidation and master documents', 'Pre-alerts, CAN and delivery orders', 'Automated duty and tax calculation', 'Email and SMS at every stage', 'Linked to warehouse, transport and customs'],
    link: { label: 'Freight forwarding software', href: '/solutions/freight-forwarding-software/' },
    screen: { url: 'fr8.codeatech.com/air', title: 'Air jobs', meta: 'Export · this week', head: ['HAWB', 'Route', 'Pieces', 'Status'], rows: [
      ['HAWB-7781', 'LHR → JFK', '14', 'ok:Delivered'], ['HAWB-7790', 'COK → DXB', '6', 'info:Pre-alert sent'],
      ['HAWB-7794', 'JFK → COK', '22', 'warn:Customs hold'], ['HAWB-7801', 'ADL → LHR', '3', 'gray:Booked'] ] },
  },
  {
    id: 'sea', icon: 'ship', eyebrow: 'Sea freight',
    title: 'Ocean freight for forwarders and NVOCCs',
    text: 'Run sea export and import from freight rate to final invoice. Consolidate cargo, issue bills of lading, plan containers and keep customs, port handling and finance connected to every job.',
    points: ['Master and house bills of lading', 'Consolidation and manifests', 'Container load plans with 3D visualization', 'Vessel schedules and cargo tracking', 'Packing lists and delivery orders', 'Customs clearance and EDI plug-ins'],
    link: { label: 'Freight forwarding software', href: '/solutions/freight-forwarding-software/' },
    screen: { url: 'fr8.codeatech.com/sea', title: 'Container tracking', meta: '12 active', head: ['Container', 'Vessel', 'POL → POD', 'Status'], rows: [
      ['MSCU 482113', 'MSC Aurora', 'NYC → COK', 'info:At sea'], ['MAEU 771204', 'Maersk Kent', 'DOH → ADL', 'warn:Customs'],
      ['CMAU 330918', 'CMA Rhone', 'LHR → JFK', 'ok:Arrived'], ['HLXU 220187', 'Berlin Exp.', 'COK → DXB', 'gray:Loading'] ] },
  },
  {
    id: 'customs', icon: 'stamp', eyebrow: 'Customs clearance',
    title: 'Customs filing without the re-keying',
    text: 'Built for customs house agents and shippers. Prepare and file documents to any port from any customs location, with tariff listings, automatic duty calculation and a verification checklist before anything is submitted.',
    points: ['Air and sea, import and export clearance', 'Tariff and notification listing', 'Automatic duty calculation', 'Checks and data verification before filing', 'CSV generation and data uploads', 'Real-time EDI interface'],
    screen: { url: 'fr8.codeatech.com/customs', title: 'Clearance queue', meta: 'Today', head: ['Job', 'Type', 'Port', 'Status'], rows: [
      ['CHA-2207', 'Sea import', 'INCOK', 'ok:Filed'], ['CHA-2211', 'Air export', 'INCOK', 'info:Verifying'],
      ['CHA-2214', 'Sea export', 'INMAA', 'warn:Duty pending'], ['CHA-2216', 'Air import', 'INBLR', 'gray:Draft'] ] },
  },
  {
    id: 'wms', icon: 'warehouse', eyebrow: 'Warehouse management',
    title: 'A connected warehouse, from dock to dispatch',
    text: 'Receive goods at the dock, store, pick and dispatch them, then invoice from the same system. Rules-driven configuration fits your process out of the box, and inventory is tracked in real time.',
    points: ['Receipt, storage, picking and dispatch', 'Wave, waveless or combined order release', 'Lot, batch and expiry-date control', 'Barcode scanning and warehouse app', 'Zones mapped one location to many', 'Automated dimensioners and RTLS'],
    link: { label: 'Warehouse management system', href: '/solutions/warehouse-management-system/' },
    screen: { url: 'fr8.codeatech.com/wms', title: 'Recent scans', meta: 'Warehouse WH-2', kpis: [
      { label: 'Utilization', value: '82%', note: '+4%' }, { label: 'Open orders', value: '64', note: '12 urgent', down: true }, { label: 'Low stock', value: '3', note: 'alerts', down: true } ],
      head: ['Barcode', 'Item', 'Bin', 'Action'], rows: [
      ['890123450012', 'Pallet · auto parts', 'A-14-03', 'ok:Put away'], ['890123450021', 'Carton · textiles', 'C-02-11', 'info:Picked'],
      ['890123450038', 'Drum · chemicals', 'H-01-02', 'warn:Hold'] ] },
  },
  {
    id: 'tms', icon: 'truck', eyebrow: 'Transport & dispatch',
    title: 'Every trip planned, every driver informed',
    text: 'Plan bookings, allocate vehicles, trailers and drivers, then manage pickup, routes and delivery. SMS and email keep every stakeholder updated, and every trip flows into accounts.',
    points: ['Trip, route and container planning', 'Vehicle, trailer and driver allocation', 'Pickup to proof of delivery', 'Driver mobile app', 'SMS and email updates', 'Integrated with accounting'],
    link: { label: 'Transportation management', href: '/solutions/transportation-management-system/' },
    screen: { url: 'fr8.codeatech.com/dispatch', title: 'Dispatch board', meta: '96 trips today', head: ['Trip', 'Driver', 'Route', 'Status'], rows: [
      ['TRP-5520', 'R. Menon', 'CFS → WH-2', 'info:En route'], ['TRP-5521', 'S. Nair', 'Port → CFS', 'ok:Delivered'],
      ['TRP-5524', 'A. Joseph', 'WH-2 → Client', 'gray:Assigned'], ['TRP-5527', 'Unassigned', 'CFS → Port', 'coral:Needs driver'] ] },
  },
  {
    id: 'cfs', icon: 'container', eyebrow: 'Container freight station',
    title: 'Every container in the station, accounted for',
    text: 'FR8 automates the station from the moment a container arrives, covering operations, finance and communication. Inventory is managed by status at every stage, with a complete audit trail on each container.',
    points: ['Arrival, inspection and yard management', 'Stuffing, de-stuffing and devanning', 'Imports, exports and auctions', 'Bonded cargo, equipment, stores and spares', 'Multiple staff can unpack one container', 'Billing, customer and vendor communication'],
    link: { label: 'Container freight station software', href: '/solutions/container-freight-station-software/' },
    screen: { url: 'fr8.codeatech.com/cfs', title: 'CFS yard', meta: '342 containers', kpis: [
      { label: 'To de-stuff', value: '18', note: '6 today' }, { label: 'Stuffing', value: '11', note: 'export' }, { label: 'Free time ending', value: '7', note: 'next 48h', down: true } ],
      head: ['Container', 'Consignee', 'Stage', 'Status'], rows: [
      ['TGHU 551902', 'Apex Imports', 'Inspection', 'warn:Hold'], ['SEGU 778134', 'Harbor Foods', 'De-stuffing', 'info:In progress'],
      ['MSCU 482113', 'Malabar Eng.', 'Yard B-04', 'ok:Cleared'] ] },
  },
  {
    id: 'track', icon: 'map-pin', eyebrow: 'Cargo tracking & customer access',
    title: 'Customers check their cargo without calling you',
    text: 'Give customers a secure website where they track air and sea shipments from order to delivery. Automatic email notices go out as milestones change, so your team answers fewer status calls.',
    points: ['Search by customer or forwarder reference', 'House and master waybill, BL or container number', 'Air and sea, from order to receipt', 'Automatic email notifications', 'Login-controlled, private to each customer', 'Shared live status for agents and partners'],
    screen: { url: 'track.codeatech.com', title: 'Track a shipment', meta: 'HBL-0318', head: ['Milestone', 'Place', 'Date', ''], rows: [
      ['Booking confirmed', 'New York', '18 Nov', 'ok:Done'], ['BL issued', 'New York', '21 Nov', 'ok:Done'],
      ['Vessel departed', 'USNYC', '22 Nov', 'ok:Done'], ['Arrival', 'INCOK', '14 Dec', 'info:Expected'] ] },
  },
];

/* ---------- smaller modules ---------- */
export const more = [
  { icon: 'tags', title: 'Rates, quotes & CRM', text: 'Freight rate and quote management linked to bookings, with CRM and sales-force management.' },
  { icon: 'landmark', title: 'Foreign trade zones', text: 'FTZ inventory linked to import and export, so companies can file the forms U.S. Customs needs.' },
  { icon: 'receipt', title: 'Accounting & billing', text: 'Multi-tier accounting with multiple currencies and tax rules. Schedule invoices at any time, regardless of ETD or ETA.' },
  { icon: 'smartphone', title: 'Mobile apps', text: 'Apps for warehouse teams and drivers keep FR8 up to date from the floor and the road.' },
  { icon: 'chart-column', title: 'Reports & MIS', text: 'Statutory and non-statutory reports in predefined formats, from line-level data to management dashboards.' },
  { icon: 'scan-line', title: 'Dimensioners & RTLS', text: 'Capture weight and volume with automated dimensioners, and locate people and assets with IoT-based RTLS.' },
];

/* ---------- product tour: one shipment, six steps ---------- */
export const tour = [
  { id: 't1', title: 'See the whole operation', text: 'The dashboard shows shipments, containers, trips and receivables in real time.' },
  { id: 't2', title: 'Book the shipment', text: 'Shipper, consignee, ports and cargo are captured once.' },
  { id: 't3', title: 'Generate documents', text: 'The bill of lading is produced from the booking, in your format.' },
  { id: 't4', title: 'Track and notify', text: 'Milestones update and every party is notified automatically.' },
  { id: 't5', title: 'Invoice in any currency', text: 'Bill the customer at any stage, with taxes applied.' },
  { id: 't6', title: 'Report and improve', text: 'Revenue, volume and performance by customer and trade lane.' },
];

/* ---------- documents FR8 produces ---------- */
export const documents = [
  { code: 'AWB', name: 'Air waybill' }, { code: 'HAWB', name: 'House air waybill' }, { code: 'MBL', name: 'Master bill of lading' },
  { code: 'HBL', name: 'House bill of lading' }, { code: 'MAN', name: 'Cargo manifest' }, { code: 'CLP', name: 'Container load plan' },
  { code: 'PA', name: 'Pre-alert' }, { code: 'CAN', name: 'Cargo arrival notice' }, { code: 'DO', name: 'Delivery order' },
  { code: 'PL', name: 'Packing list' }, { code: 'INV', name: 'Invoices and purchase bills' }, { code: 'EDI', name: 'Customs filings and EDI' },
];

/* ---------- integrations ---------- */
export const integrations = [
  { icon: 'stamp', title: 'Customs EDI', text: 'Real-time EDI interface for customs filing.' },
  { icon: 'file-input', title: 'Agent manifest data', text: 'Receive manifest data from your overseas agents.' },
  { icon: 'send', title: 'Electronic shipment data', text: 'Send shipment data to your customers automatically.' },
  { icon: 'blocks', title: 'Your existing systems', text: 'Real-time integration with your current platforms, including SaaS tools.' },
  { icon: 'calculator', title: 'Accounting software', text: 'Transfer warehouse invoices to your book-keeping system.' },
  { icon: 'message-square', title: 'Email and SMS', text: 'Automated messages at every stage of a shipment.' },
];

/* ---------- FAQ (also published as FAQPage structured data) ---------- */
export const faq = [
  { q: 'Who is Codea FR8 built for?', a: 'Freight forwarders, NVOCCs, forwarding agents, freight brokers, cargo consolidators, couriers, customs house agents, container freight stations, warehouse providers and supply chain companies.' },
  { q: 'Can NVOCCs and freight forwarders use the same system?', a: 'Yes. Both run their forwarding business on Codea FR8, with modules for air, sea, customs, warehousing, transport and accounting.' },
  { q: 'Is FR8 cloud-based or on-premise?', a: 'Your choice. Use Codea FR8 in our cloud, hosted in a secure data centre, or install it on your own servers and infrastructure.' },
  { q: 'Does it connect to customs and our other systems?', a: 'Yes. FR8 has a real-time customs EDI interface, receives manifest data from agents, sends electronic shipment data to customers, and integrates with existing platforms, including SaaS tools.' },
  { q: 'Does it support multiple currencies and tax rules?', a: 'Yes. FR8 is built for international operations, with multiple currencies, taxation rules and international transactions. Invoices can be scheduled at any time, regardless of ETD or ETA.' },
  { q: 'Can our customers track their own shipments?', a: 'Yes. Customers log in to a secure tracking website and search by their reference, your reference, house or master waybill, bill of lading, container number or date range. Automatic email notices keep them updated.' },
  { q: 'Can we start with one module?', a: 'Yes. FR8 modules, such as air freight, can be deployed on their own and integrate with the rest of the system.' },
  { q: 'Are there mobile apps?', a: 'Yes, for warehouse teams and for drivers.' },
  { q: 'How long does implementation take?', a: 'It depends on your modules, locations and data. After a discovery session, the Codea team gives you a plan and timeline.' },
];
