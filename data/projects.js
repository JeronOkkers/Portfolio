// Curated project list. Edit this file to add/update projects —
// the Works grid and each /works/[slug] page are generated from it.
//
// status: 'live' | 'in-development' | 'paused' | 'academic' | 'archived'
// drawing: which object in components/line-art.js is the cover

const projects = [
  {
    slug: 'order-tracker',
    title: 'Order Tracker',
    year: '2026–',
    status: 'live',
    summary:
      'Type in an order number and see where it is: picked, packed, waybill created, collected. It works like courier tracking, but for everything that happens before the courier arrives.',
    description: [
      'Answering "where is this order?" used to mean checking several systems by hand. The tracker brings those steps into one timeline per order, so a manager can answer it in seconds.',
      'A scheduled SQL job picks up only what changed since the last run and refreshes a separate reporting table every few minutes. The screens read that table, so nobody looking up an order slows down the live warehouse system. A quick report came first, then an ASP.NET Core web app with its own sign-in and a page that shows whether the background jobs are healthy.',
      'I ran it as a proper project: proposal and sign-off, mockups, read-only access to the source systems, decision records, a runbook and a Git history, so someone else could take it over.'
    ],
    stack: ['ASP.NET Core', 'C#', 'SQL Server', 'T-SQL', 'SSRS'],
    platform: 'Internal web app',
    drawing: 'parcel'
  },
  {
    slug: 'os-label-printer',
    title: 'OS Label Printer',
    year: '2025–',
    status: 'live',
    summary:
      'Full-stack web app that pulls product data from the Cin7 / DEAR inventory API and prints barcode labels straight to Zebra thermal printers.',
    description: [
      'Built to remove a manual step on a warehouse floor: instead of retyping product details, an operator looks up a product and prints a ready-to-scan label in one go.',
      'The app talks to the Cin7 Core (DEAR) REST API for product and stock data, renders CODE128 barcodes with JsBarcode, and sends the label to Zebra ZD230 thermal printers.',
      'It is the most production-ready thing I have built.'
    ],
    stack: ['JavaScript', 'Cin7 / DEAR API', 'JsBarcode', 'Zebra ZD230'],
    platform: 'Web (internal tool)',
    drawing: 'printer'
  },
  {
    slug: 'warehouse-process-automation',
    title: 'Warehouse Process Automation',
    year: '2026',
    status: 'live',
    summary:
      'Scan-validation and workflow improvements for a live warehouse management system — picking, packing, receiving, replenishment and returns.',
    description: [
      'I work in a distribution centre as a hybrid warehouse operative and IT support person, so I see exactly where the process breaks down on the floor, then fix it in the system.',
      'Highlights: step-by-step scan validation for bulk picking (location, pallet, SKU, quantity) so wrong picks are caught at the scanner instead of at dispatch; pick sequencing that follows FIFO and separates online from B2B orders; a packing flow with its own web template; guards against the same item being scanned twice on a return; and smarter receiving, unpacking and replenishment steps.',
      'Everything runs on the live floor every day, so changes are tested with real pickers before they go wide. Company-specific details are deliberately left out of this write-up.'
    ],
    stack: ['SQL Server', 'T-SQL', 'WMS workflows', 'HTML / JavaScript'],
    platform: 'Internal tooling',
    drawing: 'scanner'
  },
  {
    slug: 'ops-dashboards',
    title: 'Operations Dashboards & Reporting',
    year: '2026',
    status: 'live',
    summary:
      'Live dashboards and reports that give managers real-time visibility of warehouse moves, stock counts and transactions.',
    description: [
      'Managers kept asking the same questions — what still needs moving, who counted what, where are we against plan — and answering them by hand. I turned those into live SQL-backed dashboards and printable reports.',
      'Examples include a bulk-move board for peak season, a per-user stock-count (cycle count) report, and a navigation index that ties the dashboards together so people can find the right one.'
    ],
    stack: ['SQL Server', 'SSRS', 'T-SQL'],
    platform: 'Web dashboards',
    drawing: 'monitor'
  },
  {
    slug: 'erp-integrations-alerting',
    title: 'ERP Integrations & Alerting',
    year: '2026',
    status: 'live',
    summary:
      'Glue between the warehouse system, the ERP and shipping — plus automatic Teams alerts when a sync fails.',
    description: [
      'The warehouse system, the ERP (Cin7 Core) and the shipping platform each hold part of the picture. I build the connections: creating draft stock adjustments in the ERP when stock is reclassified, and tracking down address and carrier issues in the shipping hand-off.',
      'A PowerShell job watches for posting errors and sends a Microsoft Teams alert to the right managers, so problems are fixed the same day instead of surfacing in a month-end reconciliation.'
    ],
    stack: ['PowerShell', 'T-SQL', 'REST APIs', 'Microsoft Teams'],
    platform: 'Back-end automation',
    drawing: 'plug'
  },
  {
    slug: 'it-ticketing',
    title: 'Internal IT Ticketing',
    year: '2026',
    status: 'in-development',
    summary:
      'A small custom ticketing system for scanner problems, IT complaints and system-improvement requests on the warehouse floor.',
    description: [
      'Requests used to arrive by word of mouth and chat messages, which meant things got lost. This is a lightweight, locally hosted ticketing tool so issues and improvement ideas are logged, prioritised and closed properly.',
      'It sits alongside the day-to-day IT support side of my role: scanners, Wi-Fi, networking and remote access.'
    ],
    stack: ['Web app', 'SQL', 'Networking'],
    platform: 'Internal web app',
    drawing: 'ticket'
  },
  {
    slug: 'statnav',
    title: 'StatNav',
    year: '2026–',
    status: 'in-development',
    summary:
      'Workforce management SaaS for marketing-activation teams — shifts, attendance and breaks across clients and activations.',
    description: [
      'StatNav is a Deputy / Roubler-style platform aimed at companies that run marketing activations: they schedule promoters into shifts at client activations and need to know who actually showed up, when, and for how long.',
      'The domain model covers organisations, users, employees, clients, activations, shifts, attendance and breaks. Field staff use a mobile app; managers use a web dashboard.',
      'I am building it in strict, phase-gated steps — each phase gets a hardening review before the next one starts.'
    ],
    stack: ['Expo / React Native', 'Next.js', 'Supabase', 'PostgreSQL', 'TypeScript'],
    platform: 'iOS / Android / Web',
    drawing: 'phone'
  },
  {
    slug: 'pick-path',
    title: 'Pick Path',
    year: '2026',
    status: 'live',
    summary:
      'A small 3D warehouse game. Plan your route to every pick, then race an algorithm that always finds the shortest one.',
    description: [
      'You get a pick list and a voxel warehouse. Tap the pins in the order you would walk them, press race, and see how many metres you wasted.',
      'Walking distances come from a breadth-first search over the floor grid, because pickers cannot walk through racking. The best route is then solved exactly with the Held–Karp algorithm for the travelling salesman problem. The orders, products and locations are all made up.'
    ],
    stack: ['Three.js', 'JavaScript', 'Graph search', 'Dynamic programming'],
    platform: 'Browser game',
    website: '/play/pick-path.html',
    websiteLabel: 'Play Pick Path',
    drawing: 'route'
  },
  {
    slug: 'dot-home',
    title: 'Dot Home',
    year: '2026',
    status: 'in-development',
    summary:
      'My own Android home screen: dot-matrix cards, swipeable pages, real widgets and an app drawer that sorts itself into groups.',
    description: [
      'I wanted a dot-matrix home screen without stacking up five different customisation apps, so I started a launcher of my own. It is the home app on my Samsung.',
      'It hosts real Android widgets, groups the app drawer by type, and has pages and a dock. GitHub Actions builds the APK and takes screenshots on an emulator.'
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'GitHub Actions'],
    platform: 'Android',
    drawing: 'dots'
  },
  {
    slug: 'mini-wms',
    title: 'MiniWMS',
    year: '2026',
    status: 'in-development',
    summary:
      'A tiny warehouse system in plain Python, written and debugged by hand to learn the language properly.',
    description: [
      'I work with a full warehouse management system every day, so rebuilding the basics from scratch is a good way to learn Python. No frameworks, just the language.'
    ],
    stack: ['Python'],
    platform: 'Command line',
    drawing: 'terminal'
  },
  {
    slug: 'xls-viewer',
    title: "Dad's XLS Viewer",
    year: '2026',
    status: 'live',
    summary: 'My dad needed to open Excel files on his phone, so I built him an app that does that.',
    description: ['One user, one job: open a spreadsheet on a phone and read it.'],
    stack: ['Mobile app'],
    platform: 'Phone',
    drawing: 'sheet'
  },
  {
    slug: 'cmcs',
    title: 'Contract Monthly Claim System',
    year: '2025',
    status: 'academic',
    summary:
      'ASP.NET Core MVC app for submitting and approving lecturer claims, with four roles, encrypted documents and a multi-stage approval workflow.',
    description: [
      'My strongest academic project. Lecturers submit monthly claims with supporting documents; coordinators and managers review and approve them in stages; HR gets the finalised data.',
      'Four roles managed with ASP.NET Identity, Entity Framework Core on SQL Server, and AES encryption for uploaded documents at rest.'
    ],
    stack: ['C#', '.NET 8', 'ASP.NET Core MVC', 'EF Core', 'SQL Server', 'ASP.NET Identity'],
    platform: 'Web',
    drawing: 'folder'
  },
  {
    slug: 'true-storie',
    title: 'true-storie',
    year: '2025',
    status: 'live',
    summary:
      'A blog built with Next.js and the Sanity headless CMS, deployed on Vercel.',
    description: [
      'A content site where posts are written in Sanity Studio and rendered by a Next.js front end, deployed on Vercel.'
    ],
    stack: ['Next.js', 'Sanity CMS', 'Vercel'],
    platform: 'Web',
    drawing: 'book'
  },
  {
    slug: 'portfolio',
    title: 'This website',
    year: '2023–',
    status: 'live',
    summary:
      'The site you are on. Move your mouse over the shelves on the home page, and check the health page, which runs off my watch.',
    description: [
      'Started from a template in 2023 and rebuilt in 2026 to reflect where I actually am now.',
      'The home page is a small scene about my job: someone with a lantern in a very big warehouse. I love anime and quiet, moody games, and wanted the site to feel like a still from one. The art is original and drawn in SVG, and the shelves are generated in code.',
      'The health page reads my own fitness data on the server and caches it, so visitors never have to sign in to anything.'
    ],
    stack: ['Next.js', 'React', 'Chakra UI', 'SVG', 'Chart.js', 'Vercel'],
    platform: 'Web',
    source: 'https://github.com/JeronOkkers/Portfolio',
    website: 'https://jeronokkers.vercel.app',
    drawing: 'lantern'
  },
  {
    slug: 'pdf-timetable-parser',
    title: 'PDF Timetable Parser',
    year: '2024',
    status: 'archived',
    summary:
      'Python tool that reads a timetable PDF and turns it into structured data you can actually use.',
    description: [
      'Timetables often arrive as PDFs. This script extracts the tables and turns them into structured data, so the schedule can be filtered or imported into a calendar instead of read off a PDF.'
    ],
    stack: ['Python', 'PDF parsing'],
    platform: 'CLI',
    drawing: 'page'
  },
  {
    slug: 'dailydare',
    title: 'DailyDare',
    year: '2020–2023',
    status: 'archived',
    summary:
      'My first real app — an animated, cross-platform to-do app built with React Native.',
    description: [
      'The project where I learned React Native: an animated to-do app for Android and iOS. It taught me state management, navigation and how much polish small animations add.'
    ],
    stack: ['React Native', 'Expo', 'JavaScript'],
    platform: 'Android / iOS',
    drawing: 'clipboard'
  }
]

// Home page picks, in order. The first one gets the big slot.
const home = ['order-tracker', 'os-label-printer', 'warehouse-process-automation', 'pick-path', 'statnav', 'dot-home']
export const featured = home.map(slug => projects.find(p => p.slug === slug))

export const statusLabel = {
  live: 'Live',
  'in-development': 'In development',
  paused: 'Paused',
  academic: 'Academic',
  archived: 'Archived'
}

export default projects
