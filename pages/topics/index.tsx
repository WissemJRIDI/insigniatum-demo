import Layout from '@/components/layout/Layout';
import Head from 'next/head';
import Link from 'next/link';

export default function Topics() {
  const topics = [
    {
      title: 'Computer Architecture',
      description: 'Explore the fundamentals of computer organization and architecture, including processor design, memory hierarchy, and system architecture.',
      href: '/topics/prozessorarchitektur',
      icon: (
        <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    },
    {
      title: 'RISC-V',
      description: 'Learn about the open standard instruction set architecture, its principles, and implementation in modern processors.',
      href: '/topics/riscv',
      icon: (
        <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: 'Microcontrollers',
      description: 'Discover embedded systems and microcontroller programming, from basic concepts to advanced applications.',
      href: '/topics/mikrocontroller',
      icon: (
        <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      title: 'Parallel Processing',
      description: 'Study advanced concepts in parallel computing and architecture, including multi-core systems and parallel algorithms.',
      href: '/topics/parallelverarbeitung',
      icon: (
        <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      )
    },
    {
      title: 'Peripherals',
      description: 'Learn about various peripheral devices, interfaces, and communication protocols in computer systems.',
      href: '/topics/peripherie',
      icon: (
        <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
        </svg>
      )
    },
    {
      title: 'Fundamentals',
      description: 'Master the essential concepts and principles that form the foundation of computer architecture.',
      href: '/topics/grundlagen',
      icon: (
        <svg className="w-8 h-8 text-brand-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    }
  ];

  return (
    <Layout>
      <Head>
        <title>Topics - Insigniatum</title>
        <meta name="description" content="Explore our comprehensive curriculum in computer architecture and systems engineering at Technical University of Munich." />
      </Head>

      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl">
            Learning Topics
          </h1>
          <div className="h-1 w-24 bg-brand-blue rounded-full mt-4 mx-auto"></div>
          <p className="mt-6 text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Explore our comprehensive curriculum in computer architecture and systems engineering.
          </p>
        </div>

        {/* Topics Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic, index) => (
            <Link
              key={index}
              href={topic.href}
              className="group relative bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex-shrink-0 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg group-hover:bg-brand-blue/10 transition-colors duration-200">
                  {topic.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-brand-blue dark:group-hover:text-brand-accent transition-colors duration-200">
                  {topic.title}
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300 flex-grow">
                {topic.description}
              </p>
              <div className="mt-6 flex items-center text-brand-blue dark:text-brand-accent font-medium">
                Learn More
                <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
