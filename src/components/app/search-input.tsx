
"use client"

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';

export function SearchInput({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
    
    // When searching from a layout, we might need to navigate to the correct page
    let targetPath = pathname;
    if(pathname.startsWith('/admin') && !['/admin/events', '/admin/users', '/admin/students'].includes(pathname)) {
        targetPath = '/admin/events';
    }
    if(pathname.startsWith('/event-manager') && pathname !== '/event-manager/events') {
        targetPath = '/event-manager/events';
    }
    if(pathname.startsWith('/student') && pathname !== '/student/events') {
        targetPath = '/student/events';
    }

    replace(`${targetPath}?${params.toString()}`);
  }, 300);

  return (
    <div className="relative">
      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
      <Input
        type="search"
        placeholder={placeholder}
        className="w-full bg-background shadow-none appearance-none pl-8 md:w-2/3 lg:w-1/3"
        onChange={(e) => handleSearch(e.target.value)}
        defaultValue={searchParams.get('query')?.toString() || ''}
      />
    </div>
  );
}
