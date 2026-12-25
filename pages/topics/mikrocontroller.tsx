import Layout from '../../components/layout/Layout';
import Image from 'next/image';

export default function Mikrocontroller() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Mikrocontroller und Embedded Systems
          </h1>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Mikrocontroller-Architektur
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="relative h-64 mb-6">
                <Image
                  src="/images/microcontroller-architecture.svg"
                  alt="Mikrocontroller Architektur"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-2">Kernkomponenten</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>CPU (meist RISC)</li>
                    <li>Flash-Speicher</li>
                    <li>SRAM</li>
                    <li>EEPROM</li>
                    <li>I/O Ports</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-medium mb-2">Peripherie</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Timer/Counter</li>
                    <li>ADC/DAC</li>
                    <li>UART/SPI/I2C</li>
                    <li>PWM</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Echtzeitsysteme
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="border border-gray-200 dark:border-gray-700 p-4 rounded">
                    <h3 className="text-lg font-medium mb-2">Hard Real-Time</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      Strikte zeitliche Anforderungen müssen garantiert eingehalten werden.
                    </p>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Airbag-Systeme</li>
                      <li>Flugsteuerung</li>
                      <li>Industrieroboter</li>
                    </ul>
                  </div>
                  <div className="border border-gray-200 dark:border-gray-700 p-4 rounded">
                    <h3 className="text-lg font-medium mb-2">Soft Real-Time</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      Zeitliche Anforderungen sollten meist eingehalten werden.
                    </p>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Multimedia-Systeme</li>
                      <li>Netzwerkgeräte</li>
                      <li>Haushaltsgeräte</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Internet of Things (IoT)
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="space-y-6">
                <p className="text-gray-600 dark:text-gray-400">
                  IoT verbindet eingebettete Systeme mit dem Internet und ermöglicht neue Anwendungen:
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <h3 className="text-lg font-medium mb-2">Smart Home</h3>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Heizungssteuerung</li>
                      <li>Beleuchtung</li>
                      <li>Sicherheitssysteme</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded">
                    <h3 className="text-lg font-medium mb-2">Industrie 4.0</h3>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Produktionsüberwachung</li>
                      <li>Predictive Maintenance</li>
                      <li>Automatisierung</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Entwicklung und Programmierung
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-medium mb-2">Programmiersprachen</h3>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>C/C++</li>
                      <li>Assembly</li>
                      <li>MicroPython</li>
                      <li>Arduino (Wiring)</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">Entwicklungswerkzeuge</h3>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>IDE</li>
                      <li>Debugger</li>
                      <li>Oszilloskop</li>
                      <li>Logic Analyzer</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Trends und Entwicklungen
            </h2>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
              <ul className="space-y-4 text-gray-700 dark:text-gray-300">
                <li>
                  <strong>Edge Computing:</strong> Datenverarbeitung näher am Entstehungsort
                </li>
                <li>
                  <strong>AI/ML auf MCUs:</strong> TinyML und Edge AI
                </li>
                <li>
                  <strong>Energy Harvesting:</strong> Energieautarke Systeme
                </li>
                <li>
                  <strong>Security:</strong> Verbesserte Sicherheitsfunktionen für IoT
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
} 