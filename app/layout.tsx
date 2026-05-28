import './globals.css';
import Link from "next/link";
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white dark:bg-slate-900 antialiased`}>
        {/* Global Navigation Bar */}
        <nav className="absolute top-0 left-0 w-full bg-transparent px-6 py-5">
          <ul className="flex justify-center gap-x-8 text-sm font-medium text-slate-500 dark:text-slate-400">
            <li>
              <Link href="/" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/users" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                Users
              </Link>
            </li>
            <li>
              <Link href="/posts" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                Posts
              </Link>
            </li>
          </ul>
        </nav>

        {/* Page Content */}
        {children}
      </body>
    </html>
  );
}