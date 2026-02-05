import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Cupboard Chef',
  description: 'Dynamic local-first recipe builder'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-7xl gap-6 px-4 py-3 text-sm">
            <Link href="/">Cupboard Chef</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-7xl p-4">{children}</main>
      </body>
    </html>
  );
}
