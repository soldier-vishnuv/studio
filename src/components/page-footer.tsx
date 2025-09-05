import { Logo } from './logo';

export default function PageFooter() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-6 flex justify-between items-center">
        <Logo />
        <p className="text-sm text-muted-foreground">
          &copy; {currentYear} MyCareerMap. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
