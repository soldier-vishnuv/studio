import Link from 'next/link';
import { Button } from './ui/button';
import { Logo } from './logo';
import { Github } from 'lucide-react';

export default function PageHeader() {
  return (
    <header className="border-b sticky top-0 bg-background/95 backdrop-blur-sm z-20">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="flex items-center gap-2">
          <Button variant="outline" size="icon" asChild>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
