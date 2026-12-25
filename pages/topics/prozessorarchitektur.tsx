import Layout from '../../components/layout/Layout';

export default function Prozessorarchitektur() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Prozessorarchitektur
          </h1>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Von-Neumann vs. Harvard Architektur
            </h2>
            <div className="prose dark:prose-invert max-w-none">
              <p className="mb-4">
                Die zwei grundlegenden Prozessorarchitekturen unterscheiden sich in der Organisation des Speichers:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                  <h3 className="text-lg font-medium mb-2">Von-Neumann</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Gemeinsamer Speicher für Programm und Daten</li>
                    <li>Einfachere Struktur</li>
                    <li>Kostengünstiger</li>
                    <li>Von-Neumann-Flaschenhals</li>
                  </ul>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                  <h3 className="text-lg font-medium mb-2">Harvard</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Getrennter Programm- und Datenspeicher</li>
                    <li>Paralleler Zugriff möglich</li>
                    <li>Höhere Leistung</li>
                    <li>Komplexere Struktur</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              CPU-Komponenten
            </h2>
            <div className="space-y-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                  Arithmetisch-Logische Einheit (ALU)
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  Die ALU führt arithmetische und logische Operationen aus:
                </p>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                  <li>Addition und Subtraktion</li>
                  <li>Multiplikation und Division</li>
                  <li>Logische Operationen (AND, OR, NOT)</li>
                  <li>Bit-Verschiebungen</li>
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                  Steuerwerk
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  Das Steuerwerk koordiniert alle Aktivitäten der CPU:
                </p>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                  <li>Befehlsholzyklus</li>
                  <li>Befehlsdekodierung</li>
                  <li>Timing und Synchronisation</li>
                  <li>Interrupt-Handling</li>
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-3">
                  Register
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  Register sind schnelle Speicherelemente direkt in der CPU:
                </p>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                  <li>Akkumulator: Hauptregister für arithmetische Operationen</li>
                  <li>Befehlszähler: Zeigt auf nächsten auszuführenden Befehl</li>
                  <li>Statusregister: Enthält Flags und Statusinformationen</li>
                  <li>Adressregister: Speichert Speicheradressen</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Befehlssatzarchitektur (ISA)
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Die Befehlssatzarchitektur definiert die Schnittstelle zwischen Hardware und Software:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">CISC</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Complex Instruction Set Computing</li>
                    <li>Viele komplexe Befehle</li>
                    <li>Variable Befehlslänge</li>
                    <li>Beispiel: x86</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">RISC</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Reduced Instruction Set Computing</li>
                    <li>Wenige einfache Befehle</li>
                    <li>Feste Befehlslänge</li>
                    <li>Beispiel: ARM</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Moderne Prozessortechniken
            </h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
              <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                <li>
                  <strong>Pipelining:</strong> Parallele Verarbeitung mehrerer Befehle in verschiedenen Stufen
                </li>
                <li>
                  <strong>Superskalarität:</strong> Mehrere Ausführungseinheiten arbeiten parallel
                </li>
                <li>
                  <strong>Out-of-Order Execution:</strong> Befehle werden in optimierter Reihenfolge ausgeführt
                </li>
                <li>
                  <strong>Branch Prediction:</strong> Vorhersage von Verzweigungen zur Optimierung des Befehlsflusses
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
} 