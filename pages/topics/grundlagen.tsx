import Layout from '../../components/layout/Layout';

export default function Grundlagen() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Grundlagen der Rechnerarchitektur
          </h1>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Binäre Logik
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Die binäre Logik ist das Fundament der digitalen Computertechnik. Sie basiert auf dem Konzept von zwei Zuständen: 0 und 1. Diese können verschiedene physikalische Zustände repräsentieren:
            </p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 mb-4">
              <li>Elektrische Spannung (hoch/niedrig)</li>
              <li>Magnetische Polarisation (Nord/Süd)</li>
              <li>Optische Zustände (hell/dunkel)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Boolesche Algebra
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Die Boolesche Algebra definiert die grundlegenden logischen Operationen:
            </p>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-4">
              <ul className="space-y-3">
                <li>
                  <strong className="text-gray-900 dark:text-white">UND (AND):</strong>
                  <p className="text-gray-600 dark:text-gray-400">Ergebnis ist 1, wenn beide Eingänge 1 sind</p>
                </li>
                <li>
                  <strong className="text-gray-900 dark:text-white">ODER (OR):</strong>
                  <p className="text-gray-600 dark:text-gray-400">Ergebnis ist 1, wenn mindestens ein Eingang 1 ist</p>
                </li>
                <li>
                  <strong className="text-gray-900 dark:text-white">NICHT (NOT):</strong>
                  <p className="text-gray-600 dark:text-gray-400">Invertiert den Eingang (0 wird zu 1, 1 wird zu 0)</p>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Digitale Grundbausteine
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              Aus den logischen Grundoperationen werden komplexere Bausteine aufgebaut:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">Flip-Flops</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Speichern einen binären Zustand und bilden die Grundlage für Register und Speicher
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">Multiplexer</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Schalten einen von mehreren Eingängen auf einen Ausgang durch
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">Decoder</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Wandeln binäre Codes in Einzelsignale um
                </p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">Zähler</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Erzeugen Sequenzen von binären Zahlen
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Weiterführende Konzepte
            </h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Diese Grundlagen bilden das Fundament für das Verständnis komplexerer Themen wie:
              </p>
              <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                <li>Prozessorarchitektur und Befehlsverarbeitung</li>
                <li>Speicherhierarchien und Caching</li>
                <li>Parallelverarbeitung und Pipelining</li>
                <li>Ein-/Ausgabe-Systeme und Peripherie</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
} 