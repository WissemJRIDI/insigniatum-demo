import React from 'react';

interface Field {
  name: string;
  bits: string;
  color: string;
  width: number;
}

interface InstructionFormatProps {
  title: string;
  fields: Field[];
}

const InstructionFormat: React.FC<InstructionFormatProps> = ({ title, fields }) => {
  return (
    <div className="mb-4">
      <h4 className="text-sm font-semibold mb-2 text-gray-900 dark:text-white">{title}</h4>
      <div className="flex">
        {fields.map((field, index) => (
          <div
            key={index}
            className="flex flex-col text-center"
            style={{ width: `${field.width}%` }}
          >
            <div
              className={`p-2 border border-gray-300 dark:border-gray-600 ${field.color}`}
            >
              {field.name}
            </div>
            <div className="text-xs mt-1 text-gray-600 dark:text-gray-400">{field.bits}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const RTypeFormat = () => (
  <InstructionFormat
    title="R-Type Format"
    fields={[
      { name: 'funct7', bits: '31-25', color: 'bg-red-100 dark:bg-red-900', width: 20 },
      { name: 'rs2', bits: '24-20', color: 'bg-orange-100 dark:bg-orange-900', width: 15 },
      { name: 'rs1', bits: '19-15', color: 'bg-yellow-100 dark:bg-yellow-900', width: 15 },
      { name: 'funct3', bits: '14-12', color: 'bg-green-100 dark:bg-green-900', width: 15 },
      { name: 'rd', bits: '11-7', color: 'bg-blue-100 dark:bg-blue-900', width: 15 },
      { name: 'opcode', bits: '6-0', color: 'bg-purple-100 dark:bg-purple-900', width: 20 },
    ]}
  />
);

export const ITypeFormat = () => (
  <InstructionFormat
    title="I-Type Format"
    fields={[
      { name: 'imm[11:0]', bits: '31-20', color: 'bg-red-100 dark:bg-red-900', width: 35 },
      { name: 'rs1', bits: '19-15', color: 'bg-yellow-100 dark:bg-yellow-900', width: 15 },
      { name: 'funct3', bits: '14-12', color: 'bg-green-100 dark:bg-green-900', width: 15 },
      { name: 'rd', bits: '11-7', color: 'bg-blue-100 dark:bg-blue-900', width: 15 },
      { name: 'opcode', bits: '6-0', color: 'bg-purple-100 dark:bg-purple-900', width: 20 },
    ]}
  />
);

export const STypeFormat = () => (
  <InstructionFormat
    title="S-Type Format"
    fields={[
      { name: 'imm[11:5]', bits: '31-25', color: 'bg-red-100 dark:bg-red-900', width: 20 },
      { name: 'rs2', bits: '24-20', color: 'bg-orange-100 dark:bg-orange-900', width: 15 },
      { name: 'rs1', bits: '19-15', color: 'bg-yellow-100 dark:bg-yellow-900', width: 15 },
      { name: 'funct3', bits: '14-12', color: 'bg-green-100 dark:bg-green-900', width: 15 },
      { name: 'imm[4:0]', bits: '11-7', color: 'bg-red-100 dark:bg-red-900', width: 15 },
      { name: 'opcode', bits: '6-0', color: 'bg-purple-100 dark:bg-purple-900', width: 20 },
    ]}
  />
);

export default function InstructionFormats() {
  return (
    <div className="space-y-6 p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
      <RTypeFormat />
      <ITypeFormat />
      <STypeFormat />
    </div>
  );
} 