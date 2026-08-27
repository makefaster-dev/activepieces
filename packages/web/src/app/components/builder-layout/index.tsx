import React, { Suspense } from 'react';

import { LoadingScreen } from '@/components/custom/loading-screen';
import { lazyWithRetry } from '@/lib/lazy-with-retry';

const LazyBuilderLayout = lazyWithRetry(
  () =>
    import('./builder-layout-content').then((m) => ({
      default: m.BuilderLayout,
    })),
  'builder-layout',
);

export function BuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<LoadingScreen mode="fullscreen" />}>
      <LazyBuilderLayout>{children}</LazyBuilderLayout>
    </Suspense>
  );
}
