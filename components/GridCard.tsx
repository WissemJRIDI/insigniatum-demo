interface GridCardProps {
  title: string;
  items: string[];
  className?: string;
}

export default function GridCard({ title, items, className = '' }: GridCardProps) {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow p-6 ${className}`}>
      <h3 className="text-lg font-medium mb-4">{title}</h3>
      <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}