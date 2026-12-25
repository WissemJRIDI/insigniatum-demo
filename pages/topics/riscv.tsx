import Head from "next/head";
import RISCVPipeline from "../../components/RISCVPipeline";
import MemoryHierarchy from "../../components/MemoryHierarchy";
import InstructionFormats from "../../components/InstructionFormat";
import { useState } from "react";
import Layout from "../../components/layout/Layout";

export default function RISCVPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Überblick" },
    { id: "pipeline", label: "Pipeline" },
    { id: "memory", label: "Speicherhierarchie" },
    { id: "instructions", label: "Befehlsformate" },
  ];

  return (
    <Layout>
      <Head>
        <title>RISC-V Architektur | Rechnerarchitektur</title>
        <meta name="description" content="Lernen Sie die RISC-V Architektur, ihre Register, Befehle und Assembly-Programmierung kennen." />
      </Head>
      
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4 md:mb-8">RISC-V Architektur</h1>

        {/* Tab Navigation */}
        <div className="mb-4 md:mb-8">
          <nav className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-700">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 md:px-4 py-2 text-sm font-medium whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-b-2 border-blue-500 text-blue-600"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="space-y-6 md:space-y-8">
          {activeTab === "overview" && (
            <section>
              <div className="prose dark:prose-invert max-w-none">
                <h2 id="motivation" className="text-xl md:text-2xl font-semibold mb-3 md:mb-4">Motivation und Geschichte</h2>
                <p className="mb-4 text-sm md:text-base">
                  RISC-V ist eine revolutionäre, offene Befehlssatzarchitektur (ISA), die 2010 an der University of California, Berkeley entwickelt wurde.
                  Im Gegensatz zu proprietären Architekturen wie x86 oder ARM bietet RISC-V fundamentale Vorteile durch seine Offenheit und Modularität.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-semibold mb-4 text-blue-600 dark:text-blue-400">Offenheit</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Keine Lizenzgebühren</li>
                      <li>Transparente Spezifikation</li>
                      <li>Community-getrieben</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-semibold mb-4 text-green-600 dark:text-green-400">Modularität</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Basis-ISA + Erweiterungen</li>
                      <li>Anpassbare Implementierung</li>
                      <li>Skalierbare Architektur</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-semibold mb-4 text-purple-600 dark:text-purple-400">Einfachheit</h3>
                    <ul className="list-disc list-inside space-y-2">
                      <li>Klares RISC-Design</li>
                      <li>Reduzierte Komplexität</li>
                      <li>Effiziente Pipeline</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          )}

          {activeTab === "pipeline" && (
            <section>
              <h2 id="pipeline-overview" className="text-xl md:text-2xl font-semibold mb-3 md:mb-4">RISC-V Pipeline</h2>
              <p className="mb-4 md:mb-6 text-sm md:text-base text-gray-600 dark:text-gray-400">
                Die klassische 5-Stufen-Pipeline der RISC-V Architektur ermöglicht eine effiziente Verarbeitung von Instruktionen.
                Jede Stufe führt eine spezifische Aufgabe aus, wodurch Parallelität und hoher Durchsatz erreicht werden.
              </p>
              <div className="mb-6 md:mb-8 overflow-x-auto">
                <RISCVPipeline />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                  <h3 id="pipeline-hazards" className="text-xl font-semibold mb-4">Pipeline Hazards</h3>
                  <ul className="space-y-3">
                    <li>
                      <span className="font-medium text-red-500">Strukturelle Hazards:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Ressourcenkonflikte zwischen Pipeline-Stufen</p>
                    </li>
                    <li>
                      <span className="font-medium text-yellow-500">Datenhazards:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Datenabhängigkeiten zwischen Instruktionen</p>
                    </li>
                    <li>
                      <span className="font-medium text-green-500">Kontrollhazards:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Sprünge und Verzweigungen</p>
                    </li>
                  </ul>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                  <h3 id="pipeline-optimizations" className="text-xl font-semibold mb-4">Pipeline-Optimierungen</h3>
                  <ul className="space-y-3">
                    <li>
                      <span className="font-medium text-blue-500">Forwarding:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Direkte Weitergabe von Ergebnissen</p>
                    </li>
                    <li>
                      <span className="font-medium text-purple-500">Branch Prediction:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Vorhersage von Sprungzielen</p>
                    </li>
                    <li>
                      <span className="font-medium text-pink-500">Out-of-Order Execution:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Dynamische Instruktionsausführung</p>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          )}

          {activeTab === "memory" && (
            <section>
              <h2 id="memory-hierarchy" className="text-xl md:text-2xl font-semibold mb-3 md:mb-4">Speicherhierarchie</h2>
              <p className="mb-4 md:mb-6 text-sm md:text-base text-gray-600 dark:text-gray-400">
                Die RISC-V Architektur implementiert eine moderne Speicherhierarchie mit mehreren Cache-Ebenen,
                um die Lücke zwischen schnellem Prozessor und langsamem Hauptspeicher zu überbrücken.
              </p>
              <div className="mb-6 md:mb-8 overflow-x-auto">
                <MemoryHierarchy />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                  <h3 id="cache-properties" className="text-xl font-semibold mb-4">Cache-Eigenschaften</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-red-500 mr-2"></span>
                      <span>Hohe Geschwindigkeit</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></span>
                      <span>Geringe Latenz</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
                      <span>Räumliche Lokalität</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
                      <span>Zeitliche Lokalität</span>
                    </li>
                  </ul>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                  <h3 id="cache-strategies" className="text-xl font-semibold mb-4">Cache-Strategien</h3>
                  <ul className="space-y-3">
                    <li>
                      <span className="font-medium text-blue-500">Write-Through:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Sofortiges Schreiben in alle Ebenen</p>
                    </li>
                    <li>
                      <span className="font-medium text-green-500">Write-Back:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Verzögertes Schreiben in tiefere Ebenen</p>
                    </li>
                    <li>
                      <span className="font-medium text-purple-500">Replacement:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">LRU, FIFO, Random</p>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          )}

          {activeTab === "instructions" && (
            <section>
              <h2 id="instruction-formats" className="text-xl md:text-2xl font-semibold mb-3 md:mb-4">Befehlsformate</h2>
              <p className="mb-4 md:mb-6 text-sm md:text-base text-gray-600 dark:text-gray-400">
                RISC-V verwendet verschiedene Befehlsformate für unterschiedliche Operationstypen.
                Die Formate sind so gestaltet, dass sie einfach dekodiert werden können.
              </p>
              <div className="mb-6 md:mb-8 overflow-x-auto">
                <InstructionFormats />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                  <h3 id="instruction-classes" className="text-xl font-semibold mb-4">Befehlsklassen</h3>
                  <ul className="space-y-3">
                    <li>
                      <span className="font-medium text-blue-500">Arithmetisch-Logische Befehle</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">add, sub, and, or, xor</p>
                    </li>
                    <li>
                      <span className="font-medium text-green-500">Speicherzugriffsbefehle</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">lw, sw, lb, sb</p>
                    </li>
                    <li>
                      <span className="font-medium text-purple-500">Kontrollfluss</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">beq, bne, jal, jalr</p>
                    </li>
                  </ul>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
                  <h3 id="instruction-features" className="text-xl font-semibold mb-4">Besonderheiten</h3>
                  <ul className="space-y-3">
                    <li>
                      <span className="font-medium text-red-500">Feste Länge:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">32-Bit Basisinstruktionen</p>
                    </li>
                    <li>
                      <span className="font-medium text-yellow-500">Alignment:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">4-Byte ausgerichtet</p>
                    </li>
                    <li>
                      <span className="font-medium text-pink-500">Erweiterungen:</span>
                      <p className="text-sm text-gray-600 dark:text-gray-400">16-Bit komprimierte Befehle (RV32C)</p>
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </Layout>
  );
} 