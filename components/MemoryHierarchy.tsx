import React, { useEffect, useRef, useState } from 'react';
import { Group } from '@visx/group';
import { Polygon } from '@visx/shape';

interface MemoryLevel {
  name: string;
  size: string;
  latency: string;
  color: string;
}

const memoryLevels: MemoryLevel[] = [
  { name: 'Registers', size: '1 KB', latency: '1 cycle', color: '#ef4444' },
  { name: 'L1 Cache', size: '64 KB', latency: '2-4 cycles', color: '#f97316' },
  { name: 'L2 Cache', size: '256 KB', latency: '10-20 cycles', color: '#eab308' },
  { name: 'L3 Cache', size: '8 MB', latency: '40-60 cycles', color: '#22c55e' },
  { name: 'Main Memory', size: '16+ GB', latency: '100+ cycles', color: '#3b82f6' },
];

const MemoryHierarchy: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 600, height: 400 });

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        setDimensions({
          width: Math.min(600, containerWidth - 20), // 20px padding
          height: Math.min(400, containerWidth * 0.66)
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  const margin = { 
    top: Math.max(20, dimensions.height * 0.1), 
    right: Math.max(40, dimensions.width * 0.1), 
    bottom: Math.max(20, dimensions.height * 0.1), 
    left: Math.max(40, dimensions.width * 0.1) 
  };
  
  const contentWidth = dimensions.width - margin.left - margin.right;
  const contentHeight = dimensions.height - margin.top - margin.bottom;
  const levelHeight = contentHeight / memoryLevels.length;

  return (
    <div ref={containerRef} className="w-full overflow-x-hidden">
      <div className="relative flex justify-center">
        <svg width={dimensions.width} height={dimensions.height}>
          <Group top={margin.top} left={margin.left}>
            {memoryLevels.map((level, i) => {
              const topWidth = contentWidth * (0.2 + (i * 0.2));
              const bottomWidth = contentWidth * (0.2 + ((i + 1) * 0.2));
              
              const points = [
                [-(bottomWidth / 2), levelHeight * (i + 1)],
                [bottomWidth / 2, levelHeight * (i + 1)],
                [topWidth / 2, levelHeight * i],
                [-(topWidth / 2), levelHeight * i]
              ];

              return (
                <g key={level.name} transform={`translate(${contentWidth / 2}, 0)`}>
                  <Polygon
                    points={points.map(p => [p[0], p[1]] as [number, number])}
                    fill={level.color}
                    stroke="#fff"
                    strokeWidth={1}
                  />
                  <text
                    x={0}
                    y={levelHeight * i + (levelHeight / 2)}
                    textAnchor="middle"
                    fill="white"
                    fontSize={Math.max(10, dimensions.width * 0.02)}
                    dy=".35em"
                  >
                    {level.name}
                  </text>
                  <text
                    x={0}
                    y={levelHeight * i + (levelHeight / 2)}
                    textAnchor="middle"
                    fill="white"
                    fontSize={Math.max(8, dimensions.width * 0.015)}
                    dy="1.5em"
                  >
                    {`${level.size} - ${level.latency}`}
                  </text>
                </g>
              );
            })}
          </Group>
        </svg>
      </div>
    </div>
  );
};

export default MemoryHierarchy;