export const slice = {
  id: 'qa-slice',
  name: 'Checkout slice',
  description: '',
  nodes: [
    {
      title: 'Checkout journey',
      type: 'Journey',
      status: 'existing',
      description: 'Checkout journey description'
    },
    {
      title: 'Payments framework',
      type: 'Framework',
      status: 'existing',
      description: 'Payments framework description'
    }
  ],
  connections: [
    { from: 'Checkout journey', to: 'Payments framework', type: 'depends' }
  ],
  story: [
    {
      title: 'Pay',
      text: 'The customer pays for the order and gets a receipt.',
      nodes: ['Checkout journey', 'Payments framework']
    }
  ]
};
