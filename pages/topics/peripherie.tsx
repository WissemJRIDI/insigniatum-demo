import Layout from '../../components/layout/Layout';
import Image from 'next/image';
import { useState } from 'react';
import TabPanel from '../../components/TabPanel';

const interfaceTabs = [
  {
    id: 'usb',
    label: 'USB',
    content: (
      <div>
        <h3 className="text-lg font-medium mb-4">Universal Serial Bus (USB)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium mb-2">Versionen</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>
                <span className="font-medium">USB 4.0:</span> Bis zu 40 Gbit/s
              </li>
              <li>
                <span className="font-medium">USB 3.2:</span> Bis zu 20 Gbit/s
              </li>
              <li>
                <span className="font-medium">USB 3.1:</span> Bis zu 10 Gbit/s
              </li>
              <li>
                <span className="font-medium">USB 3.0:</span> Bis zu 5 Gbit/s
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Eigenschaften</h4>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
              <li>Hot-Plugging</li>
              <li>Power Delivery</li>
              <li>Plug & Play</li>
              <li>Abwärtskompatibilität</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'pcie',
    label: 'PCIe',
    content: (
      <div>
        <h3 className="text-lg font-medium mb-4">PCI Express</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium mb-2">Generationen</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>
                <span className="font-medium">PCIe 6.0:</span> 128 GT/s pro Lane
              </li>
              <li>
                <span className="font-medium">PCIe 5.0:</span> 64 GT/s pro Lane
              </li>
              <li>
                <span className="font-medium">PCIe 4.0:</span> 32 GT/s pro Lane
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Anwendungen</h4>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
              <li>Grafikkarten</li>
              <li>NVMe SSDs</li>
              <li>Netzwerkkarten</li>
              <li>AI-Beschleuniger</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'sata',
    label: 'SATA',
    content: (
      <div>
        <h3 className="text-lg font-medium mb-4">Serial ATA</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium mb-2">Standards</h4>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li>
                <span className="font-medium">SATA 3.0:</span> 6 Gbit/s
              </li>
              <li>
                <span className="font-medium">SATA 2.0:</span> 3 Gbit/s
              </li>
              <li>
                <span className="font-medium">SATA 1.0:</span> 1.5 Gbit/s
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Features</h4>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
              <li>Hot-Swapping</li>
              <li>Native Command Queuing</li>
              <li>Port Multiplier</li>
              <li>Power Management</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
];

export default function Peripherie() {
  const [activeTab, setActiveTab] = useState('usb');

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Peripherie und Schnittstellen
          </h1>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Bussysteme
            </h2>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
              <div className="relative h-64 mb-6">
                <Image
                  src="/images/bus-system-diagram.svg"
                  alt="Systembus Diagramm"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Systembus</h3>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                    <li>Adressbus: Überträgt Speicheradressen</li>
                    <li>Datenbus: Transportiert die eigentlichen Daten</li>
                    <li>Steuerbus: Koordiniert den Datentransfer</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Schnittstellen
            </h2>
            <TabPanel
              tabs={interfaceTabs}
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Ein- und Ausgabegeräte
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-lg font-medium mb-4">Eingabegeräte</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Tastatur</h4>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Mechanische Switches</li>
                      <li>Kapazitive Sensoren</li>
                      <li>Membran-Tastaturen</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Maus</h4>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Optische Sensoren</li>
                      <li>Laser-Tracking</li>
                      <li>Bewegungserkennung</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h3 className="text-lg font-medium mb-4">Ausgabegeräte</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Display</h4>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>LCD/LED Technologie</li>
                      <li>OLED/AMOLED</li>
                      <li>Refresh Rates</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Audio</h4>
                    <ul className="list-disc list-inside text-gray-600 dark:text-gray-400">
                      <li>Digital-Analog-Wandlung</li>
                      <li>Surround Sound</li>
                      <li>Latenzoptimierung</li>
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
                  <strong>Thunderbolt:</strong> Kombinierte Daten-, Video- und Stromübertragung
                </li>
                <li>
                  <strong>USB4:</strong> Integration von Thunderbolt-Protokoll
                </li>
                <li>
                  <strong>CXL:</strong> Neue Interconnect-Technologie für Rechenzentren
                </li>
                <li>
                  <strong>NVLink:</strong> Hochgeschwindigkeits-GPU-Interconnect
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
} 