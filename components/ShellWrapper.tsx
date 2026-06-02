'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Shell from '@/components/Shell';

export default function ShellWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === '/';

  if (isHome) {
    return <>{children}</>;
  }

  return <Shell>{children}</Shell>;
}
