import Layout from '../../components/layout/Layout';

export default function Speichersysteme() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Speichersysteme
          </h1>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Speicherhierarchie
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Die Speicherhierarchie organisiert verschiedene Speichertypen nach Geschwindigkeit, Kapazität und Kosten:
            </p>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 space-y-4">
              <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                <h3 className="text-lg font-medium mb-2">Register (Level 0)</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                  <li>Schnellster Zugriff</li>
                  <li>Direkt in der CPU</li>
                  <li>Sehr kleine Kapazität</li>
                  <li>Höchste Kosten pro Byte</li>
                </ul>
              </div>
              <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                <h3 className="text-lg font-medium mb-2">Cache (Level 1-3)</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                  <li>Sehr schneller Zugriff</li>
                  <li>Zwischen CPU und Hauptspeicher</li>
                  <li>Kleine bis mittlere Kapazität</li>
                  <li>Hohe Kosten pro Byte</li>
                </ul>
              </div>
              <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                <h3 className="text-lg font-medium mb-2">Hauptspeicher (RAM)</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                  <li>Mittlere Zugriffszeit</li>
                  <li>Große Kapazität</li>
                  <li>Mittlere Kosten pro Byte</li>
                  <li>Flüchtiger Speicher</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-medium mb-2">Massenspeicher</h3>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                  <li>Langsamer Zugriff</li>
                  <li>Sehr große Kapazität</li>
                  <li>Niedrige Kosten pro Byte</li>
                  <li>Nicht-flüchtiger Speicher</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Cache-Systeme
            </h2>
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                  Cache-Organisationsprinzipien
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-2">Direct Mapping</h4>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Feste Zuordnung</li>
                      <li>Einfache Implementation</li>
                      <li>Mögliche Konflikte</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Set-Associative</h4>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Gruppenweise Zuordnung</li>
                      <li>Guter Kompromiss</li>
                      <li>Flexible Nutzung</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                  Cache-Kohärenz
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  In Mehrprozessorsystemen muss die Konsistenz der Daten in verschiedenen Caches sichergestellt werden:
                </p>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                  <li>MESI-Protokoll</li>
                  <li>Write-Through vs. Write-Back</li>
                  <li>Snooping-Mechanismen</li>
                  <li>Directory-basierte Protokolle</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Virtueller Speicher
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Virtueller Speicher ermöglicht die Nutzung von mehr Speicher als physisch vorhanden:
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Seitenverwaltung</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Aufteilung in Seiten fester Größe</li>
                    <li>Page Table für Adressübersetzung</li>
                    <li>Demand Paging</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">TLB (Translation Lookaside Buffer)</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Cache für Seitentabelleneinträge</li>
                    <li>Beschleunigt Adressübersetzung</li>
                    <li>Reduziert Speicherzugriffe</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Moderne Speichertechnologien
            </h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
              <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                <li>
                  <strong>Non-Volatile Memory (NVM):</strong> Neue Speichertypen wie 3D XPoint
                </li>
                <li>
                  <strong>Persistent Memory:</strong> Kombination von Geschwindigkeit und Nicht-Flüchtigkeit
                </li>
                <li>
                  <strong>Memory-Centric Computing:</strong> Neue Architekturen für Big Data
                </li>
                <li>
                  <strong>In-Memory Computing:</strong> Datenverarbeitung direkt im Speicher
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
} 