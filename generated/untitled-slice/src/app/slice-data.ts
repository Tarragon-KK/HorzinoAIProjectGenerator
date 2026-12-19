export interface SliceNode {
  title: string;
  type: string;
  status: string;
  lifecycle: string[];
  description: string;
}

export interface SliceConnection {
  from: string;
  to: string;
  type: string;
}

export interface Slice {
  id: string;
  name: string;
  description: string;
  nodes: SliceNode[];
  connections: SliceConnection[];
}

export const SLICE: Slice = {
  id: '59039ef6-883e-4077-a51f-c9c85ce3c97e',
  name: 'Untitled slice',
  description: '',
  nodes: [
    { title: 'ArchiMate Quickstart', type: 'Framework', status: 'existing', lifecycle: [], description: '' },
    { title: 'BPMN Workflow Starter', type: 'Framework', status: 'existing', lifecycle: [], description: '' }
  ],
  connections: [
    { from: 'ArchiMate Quickstart', to: 'BPMN Workflow Starter', type: 'connects' }
  ]
};
