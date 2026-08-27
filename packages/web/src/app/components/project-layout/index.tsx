import React, { Suspense } from 'react';

import { LoadingScreen } from '@/components/custom/loading-screen';
import { lazyWithRetry } from '@/lib/lazy-with-retry';

const LazyProjectDashboardLayout = lazyWithRetry(
  () =>
    import('./project-dashboard-layout').then((m) => ({
      default: m.ProjectDashboardLayout,
    })),
  'project-dashboard-layout',
);

export function ProjectDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<LoadingScreen mode="fullscreen" />}>
      <LazyProjectDashboardLayout>{children}</LazyProjectDashboardLayout>
    </Suspense>
  );
}

export type { ProjectDashboardLayoutHeaderTab } from './project-dashboard-layout';
