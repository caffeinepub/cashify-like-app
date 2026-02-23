import { Link } from '@tanstack/react-router';
import { Smartphone, Heart, Mail, Phone, MapPin, User } from 'lucide-react';
import AuthButton from './AuthButton';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' ? window.location.hostname : 'recircle-app';

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="rounded-lg bg-primary p-2 transition-transform group-hover:scale-105">
              <Smartphone className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-display bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Recircle
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link
              to="/valuation"
              className="transition-colors hover:text-primary text-foreground/80"
              activeProps={{ className: 'text-primary font-semibold' }}
            >
              Sell Your Device
            </Link>
            <Link
              to="/catalog"
              className="transition-colors hover:text-primary text-foreground/80"
              activeProps={{ className: 'text-primary font-semibold' }}
            >
              Browse Devices
            </Link>
            <Link
              to="/buy"
              className="transition-colors hover:text-primary text-foreground/80"
              activeProps={{ className: 'text-primary font-semibold' }}
            >
              Buy Devices
            </Link>
            <Link
              to="/buy-accessories"
              className="transition-colors hover:text-primary text-foreground/80"
              activeProps={{ className: 'text-primary font-semibold' }}
            >
              Buy Accessories
            </Link>
            <Link
              to="/repair-booking"
              className="transition-colors hover:text-primary text-foreground/80 flex items-center gap-1.5"
              activeProps={{ className: 'text-primary font-semibold' }}
            >
              <img src="/assets/generated/repair-icon.dim_64x64.png" alt="" className="h-4 w-4" />
              Book Repair
            </Link>
            <Link
              to="/track-sales"
              className="transition-colors hover:text-primary text-foreground/80"
              activeProps={{ className: 'text-primary font-semibold' }}
            >
              Track Sales
            </Link>
            <Link
              to="/profile"
              className="transition-colors hover:text-primary text-foreground/80"
              activeProps={{ className: 'text-primary font-semibold' }}
            >
              Profile
            </Link>
          </nav>

          <AuthButton />
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-card mt-auto">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="rounded-lg bg-primary p-2">
                  <Smartphone className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-bold font-display text-lg">Recircle</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Sustainable electronics recycling and buyback platform. Give your devices a second life.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link to="/valuation" className="hover:text-primary transition-colors">
                    Sell Your Device
                  </Link>
                </li>
                <li>
                  <Link to="/catalog" className="hover:text-primary transition-colors">
                    Browse Devices
                  </Link>
                </li>
                <li>
                  <Link to="/buy" className="hover:text-primary transition-colors">
                    Buy Devices
                  </Link>
                </li>
                <li>
                  <Link to="/buy-accessories" className="hover:text-primary transition-colors">
                    Buy Accessories
                  </Link>
                </li>
                <li>
                  <Link to="/repair-booking" className="hover:text-primary transition-colors">
                    Book Repair
                  </Link>
                </li>
                <li>
                  <Link to="/track-sales" className="hover:text-primary transition-colors">
                    Track Sales
                  </Link>
                </li>
                <li>
                  <Link to="/profile" className="hover:text-primary transition-colors">
                    My Profile
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Contact Us</h3>
              <div className="flex items-start gap-4">
                <div className="relative w-24 h-24 flex-shrink-0">
                  <img 
                    src="/assets/generated/company-contact.dim_400x400.png" 
                    alt="Maruthi Technologies Representative" 
                    className="w-full h-full rounded-full object-cover border-2 border-primary/20 shadow-md"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <div 
                    className="absolute inset-0 rounded-full bg-primary/10 border-2 border-primary/20 shadow-md hidden items-center justify-center"
                  >
                    <User className="h-12 w-12 text-primary/40" />
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  <h4 className="font-semibold text-foreground">Maruthi Technologies</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                      <span>2-7-380, First Floor, Prashanth Complex, Karimnagar 505001</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 flex-shrink-0" />
                      <a 
                        href="mailto:maruthitechinfo@gmail.com" 
                        className="hover:text-primary transition-colors"
                      >
                        maruthitechinfo@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 flex-shrink-0" />
                      <a 
                        href="tel:8466866844" 
                        className="hover:text-primary transition-colors"
                      >
                        8466866844
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Recircle. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with <Heart className="h-4 w-4 text-destructive fill-destructive" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(appIdentifier)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold hover:text-primary transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
