
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, Users, Briefcase, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-image-1');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="absolute top-0 left-0 w-full z-10 px-4 sm:px-6 lg:px-8 py-4">
        <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold font-headline text-primary">EventFlow</h1>
             <Button asChild variant="ghost" className="font-bold">
              <Link href="/login/student">Student Login <ArrowRight className="ml-2" /></Link>
            </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 p-4 space-y-6">
            <h2 className="text-4xl md:text-6xl font-headline font-bold leading-tight">
              Streamline Your Campus Events
            </h2>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-white/90">
              EventFlow is a dynamic web-based system designed to streamline the organization and participation of campus or institutional events.
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h3 className="text-3xl font-headline font-bold">Choose Your Role</h3>
                    <p className="text-muted-foreground mt-2">Log in to your dedicated portal.</p>
                </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle>Administrator</CardTitle>
                            <CardDescription>Manage all aspects of the platform, oversee event managers, and view system-wide analytics.</CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href="/login/admin">Admin Login</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                    <Card className="hover:shadow-lg transition-shadow">
                        <CardHeader>
                            <CardTitle>Event Manager</CardTitle>
                            <CardDescription>Create, manage, and track your events. Upload participant data and monitor engagement.</CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href="/login/event-manager">Manager Login</Link>
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>
        
        <section className="py-16 md:py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                    <div className="p-4">
                        <Briefcase className="h-10 w-10 mx-auto text-primary mb-4" />
                        <h4 className="text-xl font-headline font-bold">Event Management</h4>
                        <p className="text-muted-foreground mt-2">Create and manage events with a few clicks.</p>
                    </div>
                    <div className="p-4">
                        <Users className="h-10 w-10 mx-auto text-primary mb-4" />
                        <h4 className="text-xl font-headline font-bold">Student Participation</h4>
                        <p className="text-muted-foreground mt-2">Easily track registrations and attendance.</p>
                    </div>
                    <div className="p-4">
                        <Calendar className="h-10 w-10 mx-auto text-primary mb-4" />
                        <h4 className="text-xl font-headline font-bold">Seamless Organization</h4>
                        <p className="text-muted-foreground mt-2">All tools in one place for smooth execution.</p>
                    </div>
                </div>
            </div>
        </section>

      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} EventFlow. All rights reserved.
      </footer>
    </div>
  );
}
