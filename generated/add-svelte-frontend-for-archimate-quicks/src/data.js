export const framework = {
  name: 'ArchiMate Quickstart',
  nodes: [
    { name: 'Customer', type: 'actor', description: '' },
    { name: 'Support agent', type: 'actor', description: '' },
    { name: 'Web shop', type: 'application', description: 'The storefront customers browse and order from.' },
    { name: 'Order service', type: 'application', description: '' },
    { name: 'Payment gateway', type: 'application', description: 'Third-party gateway; its contract ends this year.' },
    { name: 'CRM', type: 'application', description: '' },
    { name: 'Order', type: 'data', description: '' },
    { name: 'Customer record', type: 'data', description: '' }
  ]
};

export const layers = [
  { type: 'actor', label: 'Business actors', color: '#fff3b0' },
  { type: 'application', label: 'Application components', color: '#b5e3f5' },
  { type: 'data', label: 'Data objects', color: '#c9f0c1' }
];
