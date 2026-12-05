/**
 * Codea product pages outside FR8: /solutions/fleet-management-software/, /port-management-system/,
 * /supply-chain-management-software/, /hrms-software/, /office-automation-software/, /pharmacy-management-software/.
 * Features come from the old site's product pages (fleet-management-softwares, quiq-scm, quiq-hrms, quiq-office,
 * quiq-pharma) and its homepage (Codea PMIS). Screens are illustrations ("Illustrative example"), with no client data.
 * Rendered by src/pages/solutions/<slug>.astro through components/product/ProductPage.astro.
 */
import type { Screen } from './fr8';
import type { Group } from './fr8-modules';

export type Product = {
  slug: string;
  name: string;             // product name, e.g. "Codea iFleet"
  short: string;            // what it is, e.g. "Fleet management"
  seoTitle: string;
  description: string;
  title: string;            // H1
  lead: string;
  audience: string[];
  hero: Screen;
  heroNote: { icon: string; title: string; text: string };
  highlights: { icon: string; title: string; text: string }[];
  groups: Group[];
  steps?: { title: string; text: string }[];
  stepsTitle?: string;
  stepsPhoto?: string;      // photo faintly behind the steps band, path under src/assets/images
  stepsPhotoLight?: boolean; // darken a bright steps photo (BandPhoto `light`)
  faq: { q: string; a: string }[];
  options: string[];        // "What do you need?" checkboxes in the enquiry form
  related: { icon: string; title: string; text: string; href: string }[];
  todo?: string;            // shown as a TO CONFIRM note when the product's details are still missing
  overview?: { title: string; text: string[]; photo?: string }; // replaces the capability tabs when a product has no feature groups yet; `photo` turns it into a navy band with the photo faintly behind
};

const u = (product: string, path: string) => `${product}.codeatech.com/${path}`;

const rel = {
  fr8: { icon: 'ship', title: 'Codea FR8', text: 'The logistics ERP: forwarding, warehousing, transport, CFS and accounting.', href: '/solutions/logistics-erp/' },
  fleet: { icon: 'truck', title: 'Codea iFleet', text: 'Fleet management: vehicles, maintenance, parts and fuel.', href: '/solutions/fleet-management-software/' },
  scm: { icon: 'boxes', title: 'Codea Quiq SCM', text: 'Supply chain management: demand, sales teams and delivery.', href: '/solutions/supply-chain-management-software/' },
  hrms: { icon: 'users', title: 'Codea Quiq HRMS', text: 'HR and payroll: attendance, leave, payroll and incentives.', href: '/solutions/hrms-software/' },
  office: { icon: 'workflow', title: 'Codea Quiq Office', text: 'Office automation: requests, approvals and reporting.', href: '/solutions/office-automation-software/' },
  quarto: { icon: 'factory', title: 'Codea Quarto ERP', text: 'ERP for manufacturers and distributors.', href: '/industries/manufacturing/' },
  treat: { icon: 'stethoscope', title: 'Codea Treat', text: 'Clinic and hospital outpatient software.', href: '/industries/healthcare/' },
  logistics: { icon: 'ship', title: 'Logistics & supply chain', text: 'All Codea software for logistics businesses.', href: '/industries/logistics/' },
  custom: { icon: 'code', title: 'Custom software', text: 'When you need something built around your process.', href: '/services/custom-software-development/' },
};

export const products: Record<string, Product> = {
  /* ------------------------------------------------------------------ iFleet */
  ifleet: {
    slug: 'fleet-management-software',
    name: 'Codea iFleet',
    short: 'Fleet management',
    seoTitle: 'Fleet management software: Codea iFleet',
    description: 'Codea iFleet fleet management software tracks every vehicle and asset: documents and renewals, assignments, preventive maintenance, work orders, parts, fuel and GPS, for 10 or 10,000 assets.',
    title: 'Fleet management software for 10 or 10,000 vehicles',
    lead: 'Ditch the spreadsheets and paper. Codea iFleet tracks every detail of every vehicle, from the first start to the last stop, so you control costs, extend asset life and see your whole fleet from anywhere.',
    audience: ['Fleet managers', 'Drivers', 'Parts managers', 'Technicians', 'Transport companies', 'Field service fleets'],
    hero: { url: u('ifleet', 'fleet'), title: 'Fleet overview', meta: 'Today', kpis: [
      { label: 'Vehicles in use', value: '84', note: 'of 96' }, { label: 'PM due', value: '7', note: 'this week', down: true }, { label: 'Fuel cost', value: '$12.4k', note: 'this month' } ],
      head: ['Vehicle', 'Driver', 'Odometer', 'Status'], rows: [
      ['TRK-104', 'R. Menon', '84,210 km', 'ok:On route'], ['VAN-022', 'S. Patel', '41,986 km', 'warn:Service due'], ['TRK-117', 'J. Thomas', '120,442 km', 'info:In workshop'], ['CAR-009', 'Unassigned', '18,330 km', 'gray:Idle'] ] },
    heroNote: { icon: 'bell', title: 'Registration renewal due', text: 'VAN-022 · in 14 days' },
    highlights: [
      { icon: 'folder-open', title: 'All your fleet data in one place', text: 'Licences, registrations, loans and leases, warranties and notes, with renewal reminders.' },
      { icon: 'history', title: 'A full trail for every asset', text: 'Assignments, locations, maintenance, fuel and expenses, a few clicks away.' },
      { icon: 'gauge', title: 'Better utilisation', text: 'See which assets sit idle and adjust schedules, or sell what you don’t need.' },
      { icon: 'wrench', title: 'Lower maintenance costs', text: 'Preventive maintenance and work orders that track every service and part.' },
    ],
    groups: [
      { id: 'vehicles', label: 'Vehicles & documents', icon: 'truck',
        title: 'Every vehicle, every document',
        text: 'Store everything about each vehicle and asset, and keep a complete record of everything that happens to it.',
        points: ['Licence and registration renewal reminders', 'Loan and lease details', 'Warranty information', 'Groups and locations', 'Documents and notes', 'Assignment and location history'],
        screen: { url: u('ifleet', 'vehicles/VAN-022'), title: 'VAN-022 documents', meta: 'Ford Transit · 2023', head: ['Document', 'Number', 'Expires', 'Status'], rows: [
          ['Registration', 'KL-07-CX-2210', '18 Dec 2026', 'warn:Renew soon'], ['Insurance', 'POL-883120', '02 Mar 2027', 'ok:Valid'], ['Lease', 'LS-2023-114', '31 Jan 2028', 'ok:Active'], ['Warranty', 'WR-55102', '10 May 2026', 'gray:Expired'] ] } },
      { id: 'maintenance', label: 'Maintenance', icon: 'wrench',
        title: 'Preventive maintenance and work orders',
        text: 'Track vehicle maintenance history and schedule preventive maintenance from meter readings and date intervals, so services happen before breakdowns.',
        points: ['Maintenance history for every vehicle', 'Preventive maintenance by meter reading or date', 'A list of services due, per vehicle', 'Work orders with multiple statuses', 'Service and parts cost tracking', 'In-house and outsourced maintenance'],
        screen: { url: u('ifleet', 'maintenance'), title: 'Work orders', meta: 'Open', head: ['Work order', 'Vehicle', 'Service', 'Status'], rows: [
          ['WO-3318', 'TRK-117', 'Brake pads', 'info:In progress'], ['WO-3321', 'VAN-022', '40,000 km service', 'warn:Scheduled'], ['WO-3309', 'TRK-104', 'Tyre rotation', 'ok:Completed'], ['WO-3325', 'CAR-009', 'Oil change', 'gray:Draft'] ] } },
      { id: 'parts', label: 'Parts inventory', icon: 'package',
        title: 'Parts inventory for your workshop',
        text: 'Define the parts your fleet needs and track their flow in and out of inventory, so maintenance never waits for a part.',
        points: ['Parts catalogue', 'Stock in and out', 'Parts used on each work order', 'Parts cost per vehicle'],
        screen: { url: u('ifleet', 'parts'), title: 'Parts inventory', meta: 'Main workshop', head: ['Part', 'In stock', 'Used this month', 'Status'], rows: [
          ['Oil filter', '42', '18', 'ok:OK'], ['Brake pad set', '6', '9', 'warn:Reorder'], ['Air filter', '25', '7', 'ok:OK'], ['Wiper blade', '0', '4', 'coral:Out of stock'] ] } },
      { id: 'fuel', label: 'Fuel & GPS', icon: 'fuel',
        title: 'Fuel management with GPS',
        text: 'iFleet’s fuel module combines GPS with sensors that detect fuel levels, and turns them into clear intelligence about each vehicle’s fuel consumption.',
        points: ['Detailed fuel data', 'Safety and driver behaviour reports', 'Fuel consumption targets', 'Driver challenges', 'Fuel and expense transactions per asset'],
        screen: { url: u('ifleet', 'fuel'), title: 'Fuel consumption', meta: 'This month', kpis: [
          { label: 'Avg. economy', value: '9.6', note: 'km per litre' }, { label: 'Over target', value: '3', note: 'vehicles', down: true } ],
          head: ['Vehicle', 'Litres', 'km/l', 'Target'], rows: [
          ['TRK-104', '612', '8.9', 'ok:On target'], ['TRK-117', '540', '7.8', 'warn:Over'], ['VAN-022', '238', '11.2', 'ok:On target'] ] } },
      { id: 'utilisation', label: 'Utilisation & integrations', icon: 'gauge',
        title: 'Plan and optimise asset use',
        text: 'Schedule and assign assets to drivers, and see which assets are under-used. iFleet connects to the tools you already use and pulls their data into one place.',
        points: ['Schedule and assign assets to drivers', 'Find under-used assets', 'GPS and telematics devices', 'Fuel cards', 'Maintenance shops', 'Reports across every source'],
        screen: { url: u('ifleet', 'utilisation'), title: 'Utilisation', meta: 'Last 30 days', head: ['Vehicle', 'Days used', 'Utilisation', 'Status'], rows: [
          ['TRK-104', '28', '93%', 'ok:High'], ['VAN-022', '21', '70%', 'ok:Normal'], ['CAR-009', '6', '20%', 'warn:Under-used'], ['TRK-131', '2', '7%', 'coral:Review'] ] } },
    ],
    stepsTitle: 'From the first start to the last stop',
    stepsPhoto: 'photos/fleet-vehicles.jpg', // from the old fleet management page
    steps: [
      { title: 'Add your fleet', text: 'Vehicles, assets and their documents, with renewal reminders.' },
      { title: 'Assign', text: 'Schedule assets and assign them to drivers.' },
      { title: 'Track', text: 'GPS, fuel and expenses for every trip.' },
      { title: 'Maintain', text: 'Preventive maintenance, work orders and parts.' },
      { title: 'Improve', text: 'Reports show costs, utilisation and driver behaviour.' },
    ],
    faq: [
      { q: 'How big a fleet can Codea iFleet manage?', a: 'Whether you have 10 or 10,000 vehicles and assets, iFleet gives you the software to manage and maintain them from anywhere in the world.' },
      { q: 'Does iFleet work with GPS trackers and fuel cards?', a: 'Yes. iFleet connects to GPS and telematics devices, fuel cards and maintenance shops, and pulls their data into one place for reporting.' },
      { q: 'Can we track outsourced maintenance too?', a: 'Yes. iFleet records both in-house and outsourced maintenance, with service and parts costs on each work order.' },
      { q: 'Who uses iFleet day to day?', a: 'Fleet managers, drivers, parts managers and technicians, each with access to the tools and information they need.' },
    ],
    options: ['Vehicles & documents', 'Maintenance & work orders', 'Parts inventory', 'Fuel & GPS', 'Integrations'],
    related: [rel.fr8, rel.scm, rel.logistics],
  },

  /* ------------------------------------------------------------------ PMIS */
  pmis: {
    slug: 'port-management-system',
    name: 'Codea PMIS',
    short: 'Port management',
    seoTitle: 'Port management information system: Codea PMIS',
    description: 'Codea PMIS is a port management information system that replaces manual, paper-based port processes with one digital system.',
    title: 'Port management that leaves paper behind',
    lead: 'Ports with manual, outdated systems and slow paper-based processes are at a clear disadvantage today. Codea PMIS, our port management information system, brings port operations into one digital system.',
    audience: ['Port authorities', 'Port and terminal operators'],
    hero: { url: u('pmis', 'operations'), title: 'Port operations', meta: 'Today', head: ['Vessel', 'Berth', 'ETA', 'Status'], rows: [
      ['MV Coral Bay', 'B2', '08:30', 'ok:Berthed'], ['MV Northern Star', 'B4', '11:15', 'info:Approaching'], ['MV Sea Falcon', 'Anchorage', '16:00', 'warn:Waiting'], ['MV Indus Trader', 'B1', 'Tomorrow', 'gray:Scheduled'] ] },
    heroNote: { icon: 'file-check', title: 'Paperwork digitised', text: 'One record for every vessel call' },
    highlights: [
      { icon: 'file-x', title: 'Off paper', text: 'Replace slow, paper-based processes with one digital system.' },
      { icon: 'layers', title: 'One source of truth', text: 'Everyone works from the same up-to-date information.' },
      { icon: 'zap', title: 'Faster decisions', text: 'Information arrives in time to act on it.' },
    ],
    groups: [],
    overview: { title: 'Why ports move off paper', text: [
      'A port runs on information: vessel calls, berths, cargo, charges and approvals. When that information lives on paper and in separate systems, it arrives late and gets typed again and again.',
      'Codea PMIS puts port operations in one digital system, so the people who run the port work from the same, current information.',
    ], photo: 'hero/port.jpg' },
    faq: [
      { q: 'Who is Codea PMIS for?', a: 'Ports that still rely on manual systems and paper-based processes and want to run port operations digitally.' },
      { q: 'Does PMIS work with Codea FR8?', a: 'Codea FR8 is Codea’s logistics ERP for forwarders, warehouses, transport companies and container freight stations. Ask us how PMIS and FR8 fit your operation.' },
    ],
    options: ['Port operations', 'Integration with other systems', 'A demo'],
    related: [rel.fr8, rel.fleet, rel.logistics],
    todo: 'PMIS module and feature list (the old site has only a one-line description)',
  },

  /* ------------------------------------------------------------------ Quiq SCM */
  scm: {
    slug: 'supply-chain-management-software',
    name: 'Codea Quiq SCM',
    short: 'Supply chain management',
    seoTitle: 'Supply chain management software: Codea Quiq SCM',
    description: 'Codea Quiq SCM supply chain software for direct materials: demand and resource planning, inventory, sales teams in the field, delivery planning and tracking, with accounts receivable and payable in sync.',
    title: 'Supply chain software for direct materials, from demand to delivery',
    lead: 'Codea Quiq SCM automates supply chain execution for direct materials. It brings demand and resource planning, inventory, field sales and delivery together, and keeps accounts receivable and payable in sync.',
    audience: ['Manufacturers', 'Distributors', 'Sales teams', 'Delivery teams', 'Planners'],
    hero: { url: u('quiq', 'scm/demand'), title: 'Demand stream', meta: 'Next 4 weeks', kpis: [
      { label: 'Open orders', value: '1,284', note: '+6%' }, { label: 'Forecast accuracy', value: '91%', note: 'last quarter' }, { label: 'Over credit limit', value: '4', note: 'customers', down: true } ],
      head: ['Product family', 'Forecast', 'Orders', 'Status'], rows: [
      ['Packaging film', '18,400', '16,950', 'ok:Covered'], ['Adhesives', '7,200', '7,810', 'warn:Short'], ['Labels', '42,000', '39,300', 'ok:Covered'], ['Corrugated boxes', '9,600', '4,100', 'info:Building'] ] },
    heroNote: { icon: 'truck', title: 'Delivery plan ready', text: 'Route 3 · 14 drops today' },
    highlights: [
      { icon: 'eye', title: 'Total demand visibility', text: 'Forecasts and sales orders from every customer and office in one demand stream.' },
      { icon: 'smartphone', title: 'Sales teams in the field', text: 'An Android app for sales representatives and delivery staff.' },
      { icon: 'route', title: 'Planned, tracked deliveries', text: 'Delivery areas, vehicles, plans and routes, with proof of delivery.' },
      { icon: 'wallet', title: 'Credit kept in check', text: 'Receivables and payables in sync with accounts, with credit limits by amount or period.' },
    ],
    groups: [
      { id: 'demand', label: 'Demand planning', icon: 'chart-column',
        title: 'Total demand visibility',
        text: 'Quiq SCM aggregates forecasts and sales orders from customers and local sales offices into one demand stream. Planners see when, where and what demand is coming from, on one easy-to-use screen.',
        points: ['Organise demand by company, customer, customer type, product family or end item', 'Adjust demand by the historic accuracy of each stream', 'Demand and resource planning', 'Inventory management'],
        screen: { url: u('quiq', 'scm/demand'), title: 'Demand by customer type', meta: 'December', head: ['Customer type', 'Forecast', 'Orders', 'Accuracy'], rows: [
          ['Key accounts', '24,000', '22,840', 'ok:95%'], ['Distributors', '31,500', '27,900', 'ok:89%'], ['Retail', '12,200', '9,100', 'warn:75%'], ['Export', '9,500', '8,350', 'ok:88%'] ] } },
      { id: 'sales', label: 'Sales team', icon: 'users',
        title: 'Manage your sales force from the web',
        text: 'The web admin panel sets up sales areas and the sales hierarchy, and plans the work of every sales representative.',
        points: ['Sales areas and team hierarchy', 'Sales representatives, tasks and journey plans', 'Orders and customers', 'Daily reports and collections', 'Location tracking of representatives (optional)', 'Automatic or manual SMS alerts to customers'],
        screen: { url: u('quiq', 'scm/sales'), title: 'Journey plans', meta: 'Today', head: ['Representative', 'Area', 'Visits', 'Status'], rows: [
          ['A. Nair', 'North', '9 of 12', 'info:In field'], ['M. Rahman', 'Central', '12 of 12', 'ok:Completed'], ['K. Iyer', 'South', '4 of 10', 'info:In field'], ['P. George', 'East', '0 of 8', 'warn:Not started'] ] } },
      { id: 'field', label: 'Field app', icon: 'smartphone',
        title: 'An Android app for sales representatives',
        text: 'Representatives see their tasks, tour plan and customers, and record their work as they go.',
        points: ['Tasks and tour plans', 'Customer details and pinned locations', 'Create sales orders and view past orders', 'Daily reports, customer feedback and expenses', 'Overdue payments and collections'],
        screen: { url: u('quiq', 'scm/app'), title: 'My tour plan', meta: 'A. Nair · today', head: ['Customer', 'Task', 'Order', 'Status'], rows: [
          ['Lakeview Traders', 'Order + collection', '$2,140', 'ok:Done'], ['Metro Supplies', 'Order', '$860', 'ok:Done'], ['Sunrise Mart', 'Collection', '—', 'info:Next'], ['Hill Agencies', 'New product demo', '—', 'gray:Planned'] ] } },
      { id: 'delivery', label: 'Delivery', icon: 'truck',
        title: 'Delivery planning and proof of delivery',
        text: 'Plan deliveries by uploading the items to deliver, then give drivers their routes and customers in the app.',
        points: ['Delivery areas and vehicles', 'Delivery plans from uploaded items, quantities, invoices and customers', 'Routes and customers per route for drivers', 'Mark delivered or not delivered, with a reason', 'Import invoice and dispatch details for orders', 'High-value goods tagged with GPS or RFID, and customers kept updated on their orders'],
        screen: { url: u('quiq', 'scm/delivery'), title: 'Delivery plan', meta: 'Route 3', head: ['Invoice', 'Customer', 'Items', 'Status'], rows: [
          ['INV-20931', 'Lakeview Traders', '12', 'ok:Delivered'], ['INV-20934', 'Metro Supplies', '4', 'ok:Delivered'], ['INV-20940', 'Sunrise Mart', '9', 'warn:Not delivered'], ['INV-20942', 'Hill Agencies', '6', 'info:Out for delivery'] ] } },
      { id: 'accounts', label: 'Accounts & reports', icon: 'receipt',
        title: 'Accounts in sync, credit in check',
        text: 'Quiq SCM works with your accounting framework, so receivables and payables update instantly and credit limits are enforced by amount or period.',
        points: ['Accounts receivable and payable in sync', 'Credit limits by amount or period', 'Import customer pending payments', 'MIS reports on sales orders and representative performance'],
        screen: { url: u('quiq', 'scm/credit'), title: 'Credit control', meta: 'Today', head: ['Customer', 'Outstanding', 'Limit', 'Status'], rows: [
          ['Lakeview Traders', '$8,400', '$15,000', 'ok:Within limit'], ['Sunrise Mart', '$12,950', '$12,000', 'coral:Over limit'], ['Metro Supplies', '$3,100', '$10,000', 'ok:Within limit'], ['Hill Agencies', '$6,200', '45 days', 'warn:Overdue'] ] } },
    ],
    stepsTitle: 'From demand to delivery',
    stepsPhoto: 'photos/scm-reach-truck.jpg', stepsPhotoLight: true, // from the old Quiq SCM page
    steps: [
      { title: 'Plan demand', text: 'Forecasts and orders in one demand stream.' },
      { title: 'Sell', text: 'Representatives follow journey plans and take orders.' },
      { title: 'Invoice', text: 'Invoices and dispatch details flow to delivery.' },
      { title: 'Deliver', text: 'Drivers follow routes and confirm each drop.' },
      { title: 'Collect', text: 'Collections and credit limits stay in sync with accounts.' },
    ],
    faq: [
      { q: 'What is Codea Quiq SCM?', a: 'Supply chain management software that automates supply chain execution for direct materials: demand and resource planning, inventory, field sales, delivery and accounts.' },
      { q: 'Is there a mobile app?', a: 'Yes. Quiq SCM has a web admin panel and an Android app for sales representatives and delivery staff.' },
      { q: 'Does it work with our accounting?', a: 'Yes. Quiq SCM integrates with the accounting framework, so receivables and payables update instantly and credit limits are checked by amount or period.' },
    ],
    options: ['Demand planning', 'Sales team & field app', 'Delivery planning', 'Credit control', 'Reports'],
    related: [rel.quarto, rel.fleet, rel.fr8],
  },

  /* ------------------------------------------------------------------ Quiq HRMS */
  hrms: {
    slug: 'hrms-software',
    name: 'Codea Quiq HRMS',
    short: 'HR & payroll',
    seoTitle: 'HR and payroll software: Codea Quiq HRMS',
    description: 'Codea Quiq HRMS HR and payroll software: employee records, leave with approvals, attendance with biometric integration, allowances and deductions, weekly or monthly payroll, incentives and PF/ESI reports.',
    title: 'HR and payroll, from attendance to payslip',
    lead: 'Codea Quiq HRMS keeps every employee record, leave request and attendance entry in one system, then calculates allowances, deductions, incentives and payroll automatically.',
    audience: ['HR teams', 'Payroll teams', 'Branch managers', 'Employees', 'Multi-location businesses'],
    hero: { url: u('quiq', 'hrms/payroll'), title: 'Payroll run', meta: 'November · all locations', kpis: [
      { label: 'Employees', value: '412', note: '6 locations' }, { label: 'Payslips ready', value: '398', note: '14 pending', down: true }, { label: 'Net payroll', value: '₹1.84 cr', note: '+2.1%' } ],
      head: ['Location', 'Employees', 'Attendance', 'Status'], rows: [
      ['Kochi plant', '186', '96%', 'ok:Processed'], ['Chennai branch', '74', '94%', 'ok:Processed'], ['Bengaluru office', '58', '97%', 'info:Reviewing'], ['Contract labour', '94', '91%', 'warn:Attendance pending'] ] },
    heroNote: { icon: 'fingerprint', title: 'Attendance synced', text: 'Biometric devices · 6 locations' },
    highlights: [
      { icon: 'fingerprint', title: 'Biometric attendance', text: 'Attendance updates automatically from your biometric system.' },
      { icon: 'calendar-check', title: 'Leave with approvals', text: 'Employees request leave online; approvals follow your locations and departments.' },
      { icon: 'calculator', title: 'Automatic payroll', text: 'Weekly or monthly payroll for regular staff and contract labour.' },
      { icon: 'file-bar-chart', title: 'Statutory reports', text: 'Payroll, attendance, PF and ESI reports.' },
    ],
    groups: [
      { id: 'employees', label: 'Employees', icon: 'users',
        title: 'Employee records that keep their history',
        text: 'Save everything about each employee in the employee master, and update it without losing previous data.',
        points: ['Employee master with full history', 'Assign employees to locations', 'Transfers and suspensions', 'Employee categories'],
        screen: { url: u('quiq', 'hrms/employees'), title: 'Employees', meta: 'Kochi plant', head: ['Employee', 'Department', 'Category', 'Status'], rows: [
          ['EMP-1042 · A. Varghese', 'Production', 'Regular', 'ok:Active'], ['EMP-1107 · S. Kumar', 'Stores', 'Regular', 'info:Transfer'], ['EMP-1188 · R. Das', 'Maintenance', 'Contract', 'ok:Active'], ['EMP-0975 · L. Joseph', 'Quality', 'Regular', 'gray:Suspended'] ] } },
      { id: 'leave', label: 'Leave', icon: 'calendar-check',
        title: 'Leave rules by location and category',
        text: 'Create leave types with their own allowances and eligibility for each location and employee category. Employees request leave in the system and it follows your approval flow.',
        points: ['Leave types with configurable eligibility', 'Online leave requests', 'Approval queues by location or department', 'Leave history and balances at any time'],
        screen: { url: u('quiq', 'hrms/leave'), title: 'Leave requests', meta: 'Awaiting approval', head: ['Employee', 'Type', 'Days', 'Status'], rows: [
          ['A. Varghese', 'Casual leave', '2', 'info:With manager'], ['M. Pillai', 'Earned leave', '5', 'info:With HR'], ['R. Das', 'Sick leave', '1', 'ok:Approved'], ['T. Mathew', 'Casual leave', '3', 'coral:Rejected'] ] } },
      { id: 'attendance', label: 'Attendance', icon: 'fingerprint',
        title: 'Attendance, entered or automatic',
        text: 'Enter attendance for each location in a simple screen, or let it update automatically from your biometric attendance system.',
        points: ['Attendance entry by location', 'Biometric system integration', 'Attendance reports by category or location'],
        screen: { url: u('quiq', 'hrms/attendance'), title: 'Attendance', meta: 'Today', head: ['Location', 'Present', 'On leave', 'Source'], rows: [
          ['Kochi plant', '178', '6', 'ok:Biometric'], ['Chennai branch', '70', '3', 'ok:Biometric'], ['Bengaluru office', '55', '2', 'ok:Biometric'], ['Site office', '18', '1', 'gray:Manual'] ] } },
      { id: 'payroll', label: 'Payroll', icon: 'calculator',
        title: 'Payroll calculated for you',
        text: 'Quiq HRMS calculates allowances and deductions from attendance and each employee’s salary method, then processes payroll and produces payslips.',
        points: ['Allowance and deduction calculator', 'Weekly or monthly payroll, for regular staff and contract labour', 'Automatic payslips', 'Payroll reports'],
        screen: { url: u('quiq', 'hrms/payslips'), title: 'Payslips', meta: 'November', head: ['Employee', 'Gross', 'Deductions', 'Status'], rows: [
          ['A. Varghese', '₹48,500', '₹6,210', 'ok:Issued'], ['S. Kumar', '₹36,200', '₹4,380', 'ok:Issued'], ['R. Das (weekly)', '₹5,600', '₹420', 'ok:Issued'], ['L. Joseph', '₹52,000', '₹6,940', 'info:Draft'] ] } },
      { id: 'incentives', label: 'Incentives & reports', icon: 'trophy',
        title: 'Incentives and the reports you need',
        text: 'Calculate the incentives you pay, and report on payroll, attendance, allowances and deductions, and statutory contributions.',
        points: ['Sales incentives', 'Branch incentives', 'Production incentives', 'Payroll and attendance reports', 'Allowance and deduction reports', 'PF and ESI details'],
        screen: { url: u('quiq', 'hrms/incentives'), title: 'Incentives', meta: 'November', head: ['Type', 'Employees', 'Amount', 'Status'], rows: [
          ['Sales', '38', '₹4.6 L', 'ok:Approved'], ['Branch', '6', '₹1.2 L', 'ok:Approved'], ['Production', '112', '₹3.1 L', 'info:Calculating'] ] } },
    ],
    stepsPhoto: 'company/team-review.jpg', stepsPhotoLight: true, // two colleagues reviewing a tablet (old Perspective page)
    stepsTitle: 'From attendance to payslip',
    steps: [
      { title: 'Record', text: 'Employees and their locations and categories.' },
      { title: 'Attend', text: 'Attendance from biometric devices or entry.' },
      { title: 'Approve leave', text: 'Requests follow your approval flow.' },
      { title: 'Calculate', text: 'Allowances, deductions and incentives.' },
      { title: 'Pay and report', text: 'Payslips, payroll and PF/ESI reports.' },
    ],
    faq: [
      { q: 'Does Quiq HRMS work with biometric attendance devices?', a: 'Yes. Attendance can be entered by location or updated automatically by integrating with your biometric attendance system.' },
      { q: 'Can it run payroll for contract labour?', a: 'Yes. Payroll can be processed weekly or monthly, for regular employees and contract labour.' },
      { q: 'Can employees apply for leave themselves?', a: 'Yes. Employees log in to request leave, and requests follow an approval queue based on their location or department.' },
      { q: 'Does it produce PF and ESI reports?', a: 'Yes, along with reports on payroll, attendance, and allowances and deductions.' },
    ],
    options: ['Employee records', 'Leave', 'Attendance & biometrics', 'Payroll', 'Incentives'],
    related: [rel.office, rel.quarto, rel.custom],
  },

  /* ------------------------------------------------------------------ Quiq Office */
  office: {
    slug: 'office-automation-software',
    name: 'Codea Quiq Office',
    short: 'Office automation',
    seoTitle: 'Office automation software: Codea Quiq Office',
    description: 'Codea Quiq Office office automation software digitises back-office requests and approvals for finance, HR, IT, legal, sales and more, with alerts, dashboards and a full audit trail.',
    title: 'Office automation that ends the email-and-spreadsheet shuffle',
    lead: 'Codea Quiq Office replaces manual back-office processes with digital, automated steps that run the same way every time. Requests, approvals, documents and messages stay in one system.',
    audience: ['Finance', 'Human resources', 'IT', 'Legal', 'Sales and marketing', 'Compliance', 'Facilities'],
    hero: { url: u('quiq', 'office/requests'), title: 'Requests', meta: 'My queue', kpis: [
      { label: 'Awaiting me', value: '6', note: '2 due today', down: true }, { label: 'Approved this week', value: '41', note: '+12' }, { label: 'Avg. turnaround', value: '1.4 days', note: 'was 4.2' } ],
      head: ['Request', 'From', 'Department', 'Status'], rows: [
      ['Purchase request #2210', 'IT', 'Finance', 'info:Awaiting me'], ['Leave encashment', 'HR', 'Finance', 'info:Awaiting me'], ['Contract review', 'Sales', 'Legal', 'warn:Due today'], ['New laptop', 'Marketing', 'IT', 'ok:Approved'] ] },
    heroNote: { icon: 'check-circle', title: 'Request approved', text: 'Purchase request #2207 · 2 clicks' },
    highlights: [
      { icon: 'archive', title: 'Nothing gets lost', text: 'Requests, approvals, documents and messages stay in the system.' },
      { icon: 'bell', title: 'Alerts only when you’re needed', text: 'People are alerted when an action is theirs, not copied on every email.' },
      { icon: 'timer', title: 'Deadlines met', text: 'Reminders keep work moving, and information is entered once.' },
      { icon: 'chart-column', title: 'Transparent reporting', text: 'Dashboards and a permanent audit trail of every activity.' },
    ],
    groups: [
      { id: 'requests', label: 'Requests & approvals', icon: 'workflow',
        title: 'Digital forms with automatic routing',
        text: 'Instead of emailing a PDF or spreadsheet to a departmental mailbox, people fill in a digital form that is routed for review and approval, then posted to the system that needs it.',
        points: ['Digital request forms', 'Automatic routing for review and approval', 'Approve in a few clicks', 'Push approved information to other systems'],
        screen: { url: u('quiq', 'office/request/2210'), title: 'Purchase request #2210', meta: 'IT · 3 laptops', head: ['Step', 'Owner', 'When', 'Status'], rows: [
          ['Submitted', 'IT manager', 'Mon 09:12', 'ok:Done'], ['Budget check', 'Finance', 'Mon 14:30', 'ok:Done'], ['Approval', 'CFO', 'Today', 'info:Awaiting'], ['Purchase order', 'Procurement', '—', 'gray:Next'] ] } },
      { id: 'alerts', label: 'Alerts & reminders', icon: 'bell',
        title: 'The right people, at the right time',
        text: 'Stakeholders are alerted only when an action is needed from them. Reminders keep deadlines on track, and comments stay with the process, visible to those who need them.',
        points: ['Action alerts instead of copied emails', 'Deadline reminders', 'Comments inside the process', 'One source of record'],
        screen: { url: u('quiq', 'office/alerts'), title: 'My alerts', meta: 'Today', head: ['Alert', 'Process', 'Due', 'Status'], rows: [
          ['Approve purchase request', 'Purchasing', 'Today', 'warn:Due'], ['Review contract draft', 'Legal', 'Tomorrow', 'info:Open'], ['Sign off expenses', 'Finance', 'Fri', 'info:Open'], ['Comment on policy', 'HR', 'Done', 'ok:Done'] ] } },
      { id: 'reporting', label: 'Dashboards & audit', icon: 'chart-column',
        title: 'Dashboards and a full audit trail',
        text: 'Reporting and monitoring tools are built in, so you can see performance and every activity through dashboards. A permanent, shareable audit trail records every transaction.',
        points: ['Dashboards for every process', 'Performance and turnaround reports', 'Permanent audit trail', 'Shareable records'],
        screen: { url: u('quiq', 'office/dashboard'), title: 'Process dashboard', meta: 'This month', head: ['Process', 'Requests', 'Avg. time', 'Status'], rows: [
          ['Purchasing', '86', '1.2 days', 'ok:On target'], ['Expenses', '142', '0.8 days', 'ok:On target'], ['Contracts', '19', '3.6 days', 'warn:Slow'], ['IT requests', '64', '1.0 days', 'ok:On target'] ] } },
    ],
    stepsPhoto: 'photos/office-desks.jpg', // from the old Quiq Office page
    stepsTitle: 'Why manual processes fail, and what changes',
    steps: [
      { title: 'Request', text: 'A digital form instead of an emailed spreadsheet.' },
      { title: 'Route', text: 'It goes to the right person automatically.' },
      { title: 'Act', text: 'Alerts and reminders, approval in a few clicks.' },
      { title: 'Post', text: 'The information moves on to the system that needs it.' },
      { title: 'Report', text: 'Dashboards and an audit trail of every step.' },
    ],
    faq: [
      { q: 'Which departments can use Quiq Office?', a: 'Any back office: finance, marketing, legal, human resources, IT, sales, product development, compliance, and security and maintenance.' },
      { q: 'What goes wrong with manual processes?', a: 'Information gets lost, deadlines are missed, people are interrupted, mistakes happen, data is typed in several times and there is no audit trail. Office automation addresses all of these.' },
      { q: 'Is there an audit trail?', a: 'Yes. Audit trails are built in and create a permanent, shareable record of every transaction and activity.' },
    ],
    options: ['Requests & approvals', 'Alerts & reminders', 'Dashboards & audit trail', 'Integration with other systems'],
    related: [rel.hrms, rel.quarto, rel.custom],
  },

  /* ------------------------------------------------------------------ Quiq Pharma */
  pharma: {
    slug: 'pharmacy-management-software',
    name: 'Codea Quiq Pharma',
    short: 'Pharmacy & clinic',
    seoTitle: 'Pharmacy and clinic management software: Codea Quiq Pharma',
    description: 'Codea Quiq Pharma pharmacy and clinic management software for single pharmacies, chains, clinics and small hospitals: sales, purchasing, barcodes, lab, EMR, accounting and reports.',
    title: 'Pharmacy and clinic management in one system',
    lead: 'Codea Quiq Pharma runs a single pharmacy, a chain of pharmacies, or clinics and small hospitals. Sales, purchasing, the lab, patient records and accounts share one system, so a doctor’s prescription becomes a sales order automatically.',
    audience: ['Pharmacies', 'Pharmacy chains', 'Clinics', 'Small hospitals', 'Head offices'],
    hero: { url: u('quiq', 'pharma/stores'), title: 'Pharmacies', meta: 'Today · all locations', kpis: [
      { label: 'Sales', value: '₹3.2 L', note: '+8%' }, { label: 'Below reorder', value: '27', note: 'items', down: true }, { label: 'Lab tests', value: '64', note: '58 reported' } ],
      head: ['Location', 'Bills', 'Stock requests', 'Status'], rows: [
      ['City pharmacy', '412', '2', 'ok:Open'], ['Clinic pharmacy', '186', '1', 'ok:Open'], ['Highway branch', '98', '4', 'warn:Low stock'], ['Head office', '—', '7 to issue', 'info:Transfers'] ] },
    heroNote: { icon: 'pill', title: 'Prescription to sales order', text: 'Dr. visit · 3 medicines billed' },
    highlights: [
      { icon: 'store', title: 'One pharmacy or a chain', text: 'Each location sells and requests stock; the head office buys and transfers.' },
      { icon: 'scan-barcode', title: 'Barcodes and QR codes', text: 'Generated automatically by item and batch.' },
      { icon: 'stethoscope', title: 'Clinic and lab built in', text: 'Doctors’ case sheets, prescriptions and lab results in the same system.' },
      { icon: 'landmark', title: 'Accounts by location', text: 'Trial balance, P&L and balance sheet per location or combined.' },
    ],
    groups: [
      { id: 'pharmacy', label: 'Pharmacy', icon: 'pill',
        title: 'Pharmacy sales and stock',
        text: 'Each pharmacy handles its own sales and returns, requests stock from the head office and keeps its stock accurate.',
        points: ['Sales', 'Sales returns', 'Stock requests to the head office', 'Stock receipts', 'Stock adjustments'],
        screen: { url: u('quiq', 'pharma/sales'), title: 'Sales', meta: 'City pharmacy', head: ['Bill', 'Items', 'Amount', 'Status'], rows: [
          ['B-48211', '3', '₹642', 'ok:Paid'], ['B-48212', '1', '₹118', 'ok:Paid'], ['R-0312', '1', '−₹96', 'info:Return'], ['B-48213', '5', '₹1,284', 'ok:Paid'] ] } },
      { id: 'purchase', label: 'Purchase & head office', icon: 'package',
        title: 'Purchasing from the head office',
        text: 'Purchasing is automated from reorder levels, with approvals, goods receipts, barcodes and transfers to each pharmacy.',
        points: ['Automatic purchase requisitions from reorder levels', 'Purchase orders with queue-based approval', 'Goods receipt notes', 'Barcode and QR code generation by item and batch', 'Purchase invoices', 'Stock transfers to pharmacies'],
        screen: { url: u('quiq', 'pharma/purchase'), title: 'Purchase requisitions', meta: 'Below reorder level', head: ['Item', 'Batch', 'Stock', 'Status'], rows: [
          ['Paracetamol 500mg', 'PC2611', '120', 'info:PO raised'], ['Amoxicillin 250mg', 'AX2608', '40', 'warn:Awaiting approval'], ['Insulin pen', 'IN2612', '12', 'info:PO raised'], ['ORS sachets', 'OR2605', '300', 'ok:Received'] ] } },
      { id: 'lab', label: 'Lab', icon: 'flask-conical',
        title: 'Lab tests from prescription to result',
        text: 'Lab tests are prescribed, billed and reported in the same system, and results are emailed automatically.',
        points: ['Lab test prescriptions', 'Lab test billing', 'Result entry for billed tests', 'Automatic emailing of results'],
        screen: { url: u('quiq', 'pharma/lab'), title: 'Lab tests', meta: 'Today', head: ['Patient', 'Test', 'Billed', 'Status'], rows: [
          ['P-20411', 'Complete blood count', 'Yes', 'ok:Result emailed'], ['P-20418', 'HbA1c', 'Yes', 'info:Entering result'], ['P-20425', 'Lipid profile', 'Yes', 'gray:Sample taken'] ] } },
      { id: 'emr', label: 'EMR', icon: 'stethoscope',
        title: 'Electronic medical records for doctors',
        text: 'Doctors write case sheets and prescriptions and review results and history. A medicine prescription becomes a sales order automatically.',
        points: ['Case sheets for doctors', 'Medicine, lab test and X-ray prescriptions', 'Test results and patient history', 'Prescriptions converted to sales orders automatically'],
        screen: { url: u('quiq', 'pharma/emr/P-20411'), title: 'Patient P-20411', meta: 'Visit · today', head: ['Prescribed', 'Type', 'Dose', 'Status'], rows: [
          ['Metformin 500mg', 'Medicine', '1-0-1', 'ok:Sales order'], ['Complete blood count', 'Lab test', '—', 'ok:Billed'], ['Chest X-ray', 'X-ray', '—', 'info:Prescribed'] ] } },
      { id: 'accounts', label: 'Accounts & reports', icon: 'chart-column',
        title: 'Accounts and reports for every location',
        text: 'Accounting is built in, with statements per location or combined, and reports and dashboards for day-to-day decisions.',
        points: ['Payment and receipt vouchers, journals, credit and debit notes', 'Payables and receivables', 'Trial balance, P&L and balance sheet by location or combined', 'Daily purchase, sales, transfer and stock reports', 'Ageing, profitability and other MIS reports', 'Dashboards and charts', 'Locations, users and their permissions'],
        screen: { url: u('quiq', 'pharma/reports'), title: 'Profitability', meta: 'November', head: ['Location', 'Sales', 'Margin', 'Status'], rows: [
          ['City pharmacy', '₹38.4 L', '21%', 'ok:Above target'], ['Clinic pharmacy', '₹16.9 L', '19%', 'ok:On target'], ['Highway branch', '₹8.2 L', '14%', 'warn:Below target'] ] } },
    ],
    stepsPhoto: 'photos/healthcare.jpg', stepsPhotoLight: true, // old-site healthcare photo (the old Pharma page has only icons)
    stepsTitle: 'From consultation to sale',
    steps: [
      { title: 'Consult', text: 'The doctor writes the case sheet and prescription.' },
      { title: 'Test', text: 'Lab tests are billed and results emailed.' },
      { title: 'Dispense', text: 'The prescription becomes a sales order.' },
      { title: 'Replenish', text: 'Reorder levels trigger purchasing and transfers.' },
      { title: 'Account', text: 'Every sale and purchase posts to the accounts.' },
    ],
    faq: [
      { q: 'Is Quiq Pharma only for pharmacy chains?', a: 'No. It can run a single pharmacy, a chain of pharmacies, or clinics and small hospitals.' },
      { q: 'Does it generate barcodes?', a: 'Yes. Barcodes and QR codes are generated automatically for each item and batch.' },
      { q: 'Can doctors’ prescriptions go straight to the pharmacy?', a: 'Yes. With the EMR module, a medicine prescription is converted to a sales order automatically.' },
    ],
    options: ['Pharmacy sales & stock', 'Purchasing & head office', 'Lab', 'EMR', 'Accounting & reports'],
    related: [rel.treat, rel.hrms, rel.custom],
  },
};
