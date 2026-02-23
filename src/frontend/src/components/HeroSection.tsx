import { Link } from '@tanstack/react-router';
import { Button } from './ui/button';
import { ArrowRight, Leaf, Zap, Shield } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Leaf className="h-4 w-4" />
              Sustainable Electronics Marketplace
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display leading-tight">
              Sell Your Device or Buy{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Refurbished Electronics
              </span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl">
              Get instant quotes for your used electronics or shop quality refurbished devices. Free pickup, secure payments, and eco-friendly recycling.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/valuation">
                <Button size="lg" className="gap-2 text-lg px-8 bg-success hover:bg-success/90">
                  Sell Your Device
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/buy">
                <Button size="lg" className="gap-2 text-lg px-8 bg-secondary hover:bg-secondary/90">
                  Buy Refurbished
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/buy-accessories">
                <Button size="lg" className="gap-2 text-lg px-8 bg-info hover:bg-info/90">
                  Buy Accessories
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="font-semibold">Instant Quotes</p>
                  <p className="text-sm text-muted-foreground">In seconds</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-info/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-info" />
                </div>
                <div>
                  <p className="font-semibold">Secure Process</p>
                  <p className="text-sm text-muted-foreground">100% Safe</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative animate-slide-up animation-delay-200">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/20">
              <img
                src="/assets/generated/buy-hero.dim_1200x400.png"
                alt="Refurbished electronics marketplace"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
