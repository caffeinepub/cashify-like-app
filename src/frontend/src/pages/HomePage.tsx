import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { CheckCircle, Truck, Shield, DollarSign } from 'lucide-react';
import HeroSection from '../components/HeroSection';

export default function HomePage() {
  const categories = [
    {
      name: 'Smartphones',
      icon: '/assets/generated/smartphone-icon.dim_256x256.png',
      description: 'iPhone, Samsung, OnePlus & more',
    },
    {
      name: 'Laptops',
      icon: '/assets/generated/laptop-icon.dim_256x256.png',
      description: 'MacBook, Dell, HP & more',
    },
    {
      name: 'Tablets',
      icon: '/assets/generated/tablet-icon.dim_256x256.png',
      description: 'iPad, Samsung Tab & more',
    },
    {
      name: 'Smartwatches',
      icon: '/assets/generated/smartwatch-icon.dim_256x256.png',
      description: 'Apple Watch, Fitbit & more',
    },
  ];

  const steps = [
    { number: '1', title: 'Select Device', description: 'Choose your device from our catalog' },
    { number: '2', title: 'Get Quote', description: 'Answer questions about device condition' },
    { number: '3', title: 'Schedule Pickup', description: 'Pick a convenient time for collection' },
    { number: '4', title: 'Get Paid', description: 'Receive payment after verification' },
  ];

  return (
    <div className="flex flex-col">
      <HeroSection />

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-display mb-4">What Can You Sell?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We accept a wide range of electronics. Select your device category to get started.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link key={category.name} to="/catalog" className="group">
                <Card className="h-full transition-all hover:shadow-card hover:-translate-y-1 border-2 hover:border-primary">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="w-24 h-24 mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <img src={category.icon} alt={category.name} className="w-16 h-16 object-contain" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-display mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Selling your device is simple and straightforward. Follow these easy steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-display mb-4">Why Choose ReCircle?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We make selling your electronics easy, secure, and environmentally responsible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Instant Quotes</h3>
                <p className="text-sm text-muted-foreground">
                  Get accurate price estimates in seconds based on your device condition
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Free Pickup</h3>
                <p className="text-sm text-muted-foreground">
                  Schedule a convenient pickup time and we'll collect your device for free
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Secure Payments</h3>
                <p className="text-sm text-muted-foreground">
                  Fast and secure payment processing once your device is verified
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Eco-Friendly</h3>
                <p className="text-sm text-muted-foreground">
                  Help reduce e-waste and contribute to a sustainable future
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold font-display mb-4">Ready to Sell Your Device?</h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Get an instant quote and turn your old electronics into cash today.
              </p>
              <Link to="/catalog">
                <Button size="lg" variant="secondary" className="text-lg px-8">
                  Get Started Now
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

