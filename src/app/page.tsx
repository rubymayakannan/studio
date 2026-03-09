
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShieldAlert, MapPin, Users, Navigation, School } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LandingPage() {
  const logoImage = PlaceHolderImages.find(img => img.id === 'app-logo');

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white">
        <Link className="flex items-center justify-center gap-2" href="/">
          {logoImage && (
            <Image 
              src={logoImage.imageUrl} 
              alt="Logo" 
              width={32} 
              height={32} 
              className="rounded-md"
              data-ai-hint={logoImage.imageHint}
            />
          )}
          <span className="text-xl font-bold font-headline text-primary tracking-tight">UniTrack</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6 items-center">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/login">
            Login
          </Link>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/register">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-white overflow-hidden">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-8">
              <div className="space-y-4 max-w-[800px]">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-7xl/none font-headline">
                  Next-Gen College Bus Tracking System
                </h1>
                <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
                  Real-time GPS tracking, smart seat allotment, and automated incident alerts for students and administrators at Sathyabama University.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg" className="bg-primary px-8">
                  <Link href="/register">Student Signup</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="px-8">
                  <Link href="/login">Admin Login</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 border-y">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-4 max-w-[900px] mx-auto">
              <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-bold">
                Institution First
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
                Dedicated to Sathyabama Excellence
              </h2>
              <p className="text-muted-foreground md:text-lg">
                UniTrack is custom-built to integrate with the unique logistics of the Sathyabama Institute of Science and Technology, ensuring students arrive safely and on time to the iconic main campus.
              </p>
              <div className="flex items-center gap-2 text-primary font-semibold mt-4">
                <School className="w-6 h-6" />
                <span className="text-lg">Serving thousands of students daily</span>
              </div>
            </div>
          </div>
        </section>
        
        <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-accent/20 px-3 py-1 text-sm text-accent font-semibold">
                  Features
                </div>
                <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
                  Safety and Convenience Combined
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Advanced fleet management for modern academic institutions.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="flex flex-col items-center space-y-4 text-center p-8 bg-white rounded-2xl shadow-sm border transition-all hover:shadow-md">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Navigation className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Real-Time Tracking</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  View live locations of all Sathyabama buses with estimated arrival times and delay notifications.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center p-8 bg-white rounded-2xl shadow-sm border transition-all hover:shadow-md">
                <div className="p-4 bg-secondary/10 rounded-full">
                  <Users className="h-10 w-10 text-secondary" />
                </div>
                <h3 className="text-xl font-bold">Smart Seat Allotment</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Visualize and reserve your seat in advance. Real-time availability updates for every route.
                </p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center p-8 bg-white rounded-2xl shadow-sm border transition-all hover:shadow-md">
                <div className="p-4 bg-destructive/10 rounded-full">
                  <ShieldAlert className="h-10 w-10 text-destructive" />
                </div>
                <h3 className="text-xl font-bold">Red Alert System</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Automated accident detection with instant notifications to emergency services and administrators.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-8 w-full shrink-0 items-center px-4 md:px-6 border-t bg-white">
        <p className="text-xs text-muted-foreground">© 2024 UniTrack Sathyabama. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Terms of Service
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
