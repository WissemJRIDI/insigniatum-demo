interface PipelineStage {
  name: string;
  description: string;
  color: string;
}

interface PipelineStagesProps {
  stages: PipelineStage[];
}

export default function PipelineStages({ stages }: PipelineStagesProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {stages.map((stage, index) => (
        <div
          key={index}
          className={`${stage.color} p-4 rounded-lg shadow-sm text-center transition-transform hover:scale-105`}
        >
          <div className="text-base sm:text-sm font-medium">{stage.name}</div>
          <div className="text-sm sm:text-xs mt-2">{stage.description}</div>
        </div>
      ))}
    </div>
  );
} 