import Layout from '../../components/layout/Layout';
import PipelineStages from '../../components/PipelineStages';

const pipelineStages = [
  {
    name: 'IF',
    description: 'Instruction Fetch',
    color: 'bg-blue-100 dark:bg-blue-900',
  },
  {
    name: 'ID',
    description: 'Instruction Decode',
    color: 'bg-green-100 dark:bg-green-900',
  },
  {
    name: 'EX',
    description: 'Execute',
    color: 'bg-yellow-100 dark:bg-yellow-900',
  },
  {
    name: 'MEM',
    description: 'Memory Access',
    color: 'bg-red-100 dark:bg-red-900',
  },
  {
    name: 'WB',
    description: 'Write Back',
    color: 'bg-purple-100 dark:bg-purple-900',
  },
];

export default function Parallelverarbeitung() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Parallelverarbeitung
          </h1>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Pipelining
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="space-y-6">
                <p className="text-gray-600 dark:text-gray-400">
                  Pipelining ist eine Technik zur parallelen Verarbeitung von Befehlen in verschiedenen Verarbeitungsstufen:
                </p>
                <PipelineStages stages={pipelineStages} />
                <div className="mt-4">
                  <h3 className="text-lg font-medium mb-2">Vorteile</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Höherer Durchsatz</li>
                    <li>Bessere Ressourcennutzung</li>
                    <li>Geringere Latenz</li>
                  </ul>
                </div>
                <div className="mt-4">
                  <h3 className="text-lg font-medium mb-2">Herausforderungen</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Datenabhängigkeiten</li>
                    <li>Kontrollabhängigkeiten</li>
                    <li>Pipeline Hazards</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Superskalarität
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  Superskalare Prozessoren können mehrere Befehle gleichzeitig ausführen:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Ausführungseinheiten</h3>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Mehrere ALUs</li>
                      <li>Floating-Point-Units</li>
                      <li>Load/Store-Units</li>
                      <li>Branch-Units</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Scheduling</h3>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Out-of-Order Execution</li>
                      <li>Register Renaming</li>
                      <li>Speculation</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              SIMD und Vektorverarbeitung
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-gray-200 dark:border-gray-700 p-4 rounded">
                    <h3 className="text-lg font-medium mb-2">SIMD</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Single Instruction, Multiple Data - Eine Operation wird auf mehrere Datensätze angewendet
                    </p>
                  </div>
                  <div className="border border-gray-200 dark:border-gray-700 p-4 rounded">
                    <h3 className="text-lg font-medium mb-2">Vektorprozessor</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Spezialisierte Hardware für die Verarbeitung von Vektoren und Arrays
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">Anwendungen</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Multimedia-Verarbeitung</li>
                    <li>3D-Grafik</li>
                    <li>Wissenschaftliche Berechnungen</li>
                    <li>Signalverarbeitung</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Multicore und Multithreading
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Multicore</h3>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Mehrere CPU-Kerne</li>
                      <li>Shared Memory</li>
                      <li>Cache Coherency</li>
                      <li>NUMA Architektur</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Multithreading</h3>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Simultaneous Multithreading (SMT)</li>
                      <li>Hyper-Threading</li>
                      <li>Thread-Level Parallelism</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Moderne Entwicklungen
            </h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
              <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                <li>
                  <strong>Heterogene Systeme:</strong> Kombination verschiedener Prozessortypen (CPU, GPU, NPU)
                </li>
                <li>
                  <strong>Quantum Computing:</strong> Parallele Verarbeitung durch Quantenzustände
                </li>
                <li>
                  <strong>Neuromorphic Computing:</strong> Gehirnähnliche parallele Verarbeitung
                </li>
                <li>
                  <strong>In-Memory Processing:</strong> Parallelverarbeitung direkt im Speicher
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
} 