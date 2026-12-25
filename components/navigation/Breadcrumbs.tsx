import { useRouter } from 'next/router';
import Link from 'next/link';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/20/solid';

export default function Breadcrumbs() {
  const router = useRouter();
  const pathSegments = router.asPath.split('/').filter(segment => segment);

  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = `/${pathSegments.slice(0, index + 1).join('/')}`;
    const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
    
    return {
      href,
      label,
    };
  });

  return (
    <nav className="flex px-4 py-2 text-sm text-gray-600 dark:text-gray-400">
      <ol className="flex items-center space-x-2">
        <li>
          <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">
            <HomeIcon className="w-4 h-4" />
          </Link>
        </li>
        {breadcrumbs.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center">
            <ChevronRightIcon className="w-4 h-4 mx-1" />
            <Link
              href={crumb.href}
              className={`hover:text-blue-600 dark:hover:text-blue-400 ${
                index === breadcrumbs.length - 1
                  ? 'font-medium text-gray-900 dark:text-white'
                  : ''
              }`}
            >
              {crumb.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
} 