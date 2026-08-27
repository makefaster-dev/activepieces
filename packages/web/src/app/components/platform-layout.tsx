import React, { Suspense } from 'react';

import { LoadingScreen } from '@/components/custom/loading-screen';
import { lazyWithRetry } from '@/lib/lazy-with-retry';

const LazyPlatformLayout = lazyWithRetry(
  () =>
    import('./platform-layout-content').then((m) => ({
      default: m.PlatformLayout,
    })),
  'platform-layout',
);

export function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<LoadingScreen mode="fullscreen" />}>
      <LazyPlatformLayout>{children}</LazyPlatformLayout>
    </Suspense>
  );
}
