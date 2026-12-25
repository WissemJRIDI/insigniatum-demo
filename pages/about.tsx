import Layout from '@/components/layout/Layout';
import Head from 'next/head';

export default function About() {
  return (
    <Layout>
      <Head>
        <title>About - Insigniatum</title>
        <meta name="description" content="Learn more about Insigniatum - Advanced computer architecture and systems engineering education at Technical University of Munich." />
      </Head>

      <div className="max-w-4xl mx-auto">
        <div className="space-y-16">
          {/* Hero Section */}
          <div className="text-center space-y-6">
            <div className="inline-block">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-brand-blue via-brand-secondary to-brand-accent bg-clip-text text-transparent">
                Insigniatum
              </h1>
              <div className="h-1 w-full bg-gradient-to-r from-brand-blue via-brand-secondary to-brand-accent rounded-full mt-2"></div>
            </div>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Advanced computer architecture and systems engineering education at Technical University of Munich
            </p>
          </div>

          {/* Mission Section */}
          <section className="space-y-6">
            <div className="inline-block">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Our Mission
              </h2>
              <div className="h-1 w-1/4 bg-brand-blue rounded-full mt-2"></div>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              At Insigniatum, we bridge the gap between theoretical foundations and practical applications 
              in computer architecture and systems engineering. This platform provides students and 
              researchers with comprehensive, well-structured resources that align with the university&apos;s 
              commitment to excellence in technical education.
            </p>
          </section>

          {/* What We Offer Section */}
          <section className="space-y-8">
            <div className="inline-block">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                What We Offer
              </h2>
              <div className="h-1 w-1/4 bg-brand-blue rounded-full mt-2"></div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Architecture & Systems",
                  description: "Deep dives into computer architecture, from RISC-V to advanced microcontroller systems.",
                  icon: (
                    <svg className="w-7 h-7 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                  )
                },
                {
                  title: "Interactive Learning",
                  description: "Hands-on exercises and visualizations for complex technical concepts.",
                  icon: (
                    <svg className="w-7 h-7 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                    </svg>
                  )
                },
                {
                  title: "Research Integration",
                  description: "Topic pages from fundamentals to parallel processing.",
                  icon: (
                    <svg className="w-7 h-7 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  )
                },
                {
                  title: "Academic Excellence",
                  description: "Content structured around standard computer-architecture curricula.",
                  icon: (
                    <svg className="w-7 h-7 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  )
                }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="flex space-x-4 p-6 rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex-shrink-0 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-gray-600 dark:text-gray-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section className="space-y-6 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl border border-gray-100 dark:border-gray-700">
            <div className="inline-block">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Get in Touch
              </h2>
              <div className="h-1 w-1/4 bg-brand-blue rounded-full mt-2"></div>
            </div>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Have questions or suggestions? We&apos;re here to help. Open an issue on GitHub 
              or join our academic community discussions.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://github.com/WissemJRIDI/insigniatum-demo/issues"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-brand-blue hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors duration-200"
              >
                Contact Us
              </a>
              <a
                href="https://github.com/WissemJRIDI/insigniatum-demo/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-colors duration-200"
              >
                GitHub Issues
              </a>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
} 