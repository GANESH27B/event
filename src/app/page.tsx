
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, Users, Briefcase, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image-1');

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Calendar className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-lg">EventFlow</span>
          </Link>
          <div className="flex-1" />
          <div className="flex items-center gap-4">
             <Button asChild variant="ghost">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/login">Sign Up <ArrowRight className="ml-2" /></Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative pt-20 pb-20 md:pt-32 md:pb-32">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-center md:text-left">
                <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tighter">
                  Effortless Event Management
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0">
                  From campus workshops to institutional seminars, EventFlow provides a centralized platform for seamless event organization, registration, and management.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Button asChild size="lg">
                    <Link href="/student/events">Explore Events</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/login">Get Started</Link>
                  </Button>
                </div>
              </div>
              <div className="relative h-64 md:h-96 rounded-xl shadow-2xl">
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="object-cover rounded-xl"
                    priority
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-16 md:py-24 bg-muted/30">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-headline font-bold">Why EventFlow?</h2>
                    <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Everything you need for successful events, all in one place.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                     <div className="p-6 border rounded-lg bg-background text-center flex flex-col items-center">
                        <Briefcase className="h-10 w-10 text-primary mb-4" />
                        <h3 className="text-xl font-headline font-bold mb-2">Centralized Management</h3>
                        <p className="text-muted-foreground flex-grow">Create, publish, and manage all your events from a single, intuitive dashboard.</p>
                    </div>
                    <div className="p-6 border rounded-lg bg-background text-center flex flex-col items-center">
                        <Users className="h-10 w-10 text-primary mb-4" />
                        <h3 className="text-xl font-headline font-bold mb-2">Streamlined Registration</h3>
                        <p className="text-muted-foreground flex-grow">Simplify student participation with easy event discovery and one-click registration.</p>
                    </div>
                    <div className="p-6 border rounded-lg bg-background text-center flex flex-col items-center">
                        <Calendar className="h-10 w-10 text-primary mb-4" />
                        <h3 className="text-xl font-headline font-bold mb-2">Real-time Analytics</h3>
                        <p className="text-muted-foreground flex-grow">Gain insights into registration trends, attendance, and participant engagement.</p>
                    </div>
                </div>
            </div>
        </section>

        <section id="roles" className="py-16 md:py-24 bg-background">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-headline font-bold">A Platform Built For You</h2>
                    <p className="text-muted-foreground mt-2">Whether you're an admin, an event manager, or a student, we've got you covered.</p>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <Card className="hover:shadow-primary/10 hover:shadow-lg transition-shadow duration-300">
                        <CardHeader>
                            <CardTitle>Administrators</CardTitle>
                            <CardDescription>Oversee all events, manage users, and access system-wide analytics for comprehensive control.</CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <Button asChild variant="outline" className="w-full">
                                <Link href="/login">Admin Portal <ArrowRight className="ml-2" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                    <Card className="hover:shadow-primary/10 hover:shadow-lg transition-shadow duration-300">
                        <CardHeader>
                            <CardTitle>Event Managers</CardTitle>
                            <CardDescription>Create new events, track registrations, and manage participant data with ease.</CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <Button asChild variant="outline" className="w-full">
                                <Link href="/login">Manager Portal <ArrowRight className="ml-2" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                    <Card className="md:col-span-2 lg:col-span-1 hover:shadow-primary/10 hover:shadow-lg transition-shadow duration-300">
                        <CardHeader>
                            <CardTitle>Students</CardTitle>
                            <CardDescription>Discover events, register in one click, and track your participation history and achievements.</CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <Button asChild variant="outline" className="w-full">
                                <Link href="/login">Student Portal <ArrowRight className="ml-2" /></Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>

      </main>
      <footer className="border-t">
        <div className="container mx-auto py-6 text-center text-muted-foreground text-sm">
            <p>&copy; {new Date().getFullYear()} EventFlow. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
