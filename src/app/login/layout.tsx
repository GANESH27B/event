import Link from 'next/link';

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
       <Link href="/" className="absolute top-8 left-8 text-lg font-bold font-headline text-primary">
          EventFlow
        </Link>
      <div className="w-full max-w-md">
        {children}
      </div>
    </div>
  )
}
