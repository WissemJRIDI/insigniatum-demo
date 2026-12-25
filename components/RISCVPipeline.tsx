import React from 'react';
import ReactFlow, { 
  Handle, 
  Position, 
  Background,
  MarkerType,
} from 'reactflow';

const CustomNode = ({ data }: { data: { label: string; description: string } }) => {
  return (
    <div className="px-4 py-2 shadow-lg rounded-lg bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700">
      <Handle type="target" position={Position.Left} />
      <div>
        <div className="font-bold text-sm text-gray-900 dark:text-white">{data.label}</div>
        <div className="text-xs text-gray-600 dark:text-gray-400">{data.description}</div>
      </div>
      <Handle type="source" position={Position.Right} />
    </div>
  );
};

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes = [
  {
    id: '1',
    type: 'custom',
    position: { x: 0, y: 100 },
    data: { label: 'IF', description: 'Instruction Fetch' },
  },
  {
    id: '2',
    type: 'custom',
    position: { x: 200, y: 100 },
    data: { label: 'ID', description: 'Instruction Decode' },
  },
  {
    id: '3',
    type: 'custom',
    position: { x: 400, y: 100 },
    data: { label: 'EX', description: 'Execute' },
  },
  {
    id: '4',
    type: 'custom',
    position: { x: 600, y: 100 },
    data: { label: 'MEM', description: 'Memory Access' },
  },
  {
    id: '5',
    type: 'custom',
    position: { x: 800, y: 100 },
    data: { label: 'WB', description: 'Write Back' },
  },
];

const initialEdges = [
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    animated: true,
    style: { stroke: '#2563eb' },
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
  },
  {
    id: 'e2-3',
    source: '2',
    target: '3',
    animated: true,
    style: { stroke: '#2563eb' },
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
  },
  {
    id: 'e3-4',
    source: '3',
    target: '4',
    animated: true,
    style: { stroke: '#2563eb' },
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
  },
  {
    id: 'e4-5',
    source: '4',
    target: '5',
    animated: true,
    style: { stroke: '#2563eb' },
    markerEnd: {
      type: MarkerType.ArrowClosed,
    },
  },
];

export default function RISCVPipeline() {
  return (
    <div className="h-[300px] bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
      <ReactFlow
        nodes={initialNodes}
        edges={initialEdges}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Background />
      </ReactFlow>
    </div>
  );
} 