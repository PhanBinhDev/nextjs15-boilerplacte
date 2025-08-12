'use client';

import type { ThemeProviderProps } from 'next-themes';

import { queryClient } from '@/lib/query-client';
import { HeroUIProvider } from '@heroui/system';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ThemeProvider as NextThemesProvider } from 'next-themes';
import { useRouter } from 'next/navigation';
import * as React from 'react';

export interface ProvidersProps {
  children: React.ReactNode;
  themeProps?: ThemeProviderProps;
}

declare module '@react-types/shared' {
  interface RouterConfig {
    routerOptions: NonNullable<
      Parameters<ReturnType<typeof useRouter>['push']>[1]
    >;
  }
}

export function Providers({ children, themeProps }: ProvidersProps) {
  const router = useRouter();
  const [queryProvider] = React.useState(() => queryClient);

  return (
    <HeroUIProvider navigate={router.push}>
      <QueryClientProvider client={queryProvider}>
        <NextThemesProvider {...themeProps}>
          {children}
          <ReactQueryDevtools initialIsOpen={false} />
        </NextThemesProvider>
      </QueryClientProvider>
    </HeroUIProvider>
  );
}
