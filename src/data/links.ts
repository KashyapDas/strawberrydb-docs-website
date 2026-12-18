export const LINKS = {
  npm: 'https://www.npmjs.com/package/strawberrydb?activeTab=readme',
  githubProfile: 'https://github.com/kashyapdas',
  githubRepo: 'https://github.com/KashyapDas/StrawberryDB',
  linkedin: 'https://www.linkedin.com/in/kashyap-jyoti-das-a36769290/',
  installCmd: 'npm i strawberrydb',
  authorName: 'Kashyap Jyoti Das',
  packageName: 'strawberrydb',
} as const;

export const DOCS_NAV_ITEMS = [
  { label: 'Overview & Proxy', path: '/docs', end: true },
  { label: 'Connecting (connectSandBox)', path: '/docs/connect', end: false },
  { label: 'Data Types & Fields', path: '/docs/types', end: false },
  { label: 'API Reference (Methods)', path: '/docs/api', end: false },
  { label: 'Database Connectors', path: '/docs/connectors', end: false },
  { label: 'Quick Summary', path: '/docs/summary', end: false },
] as const;
