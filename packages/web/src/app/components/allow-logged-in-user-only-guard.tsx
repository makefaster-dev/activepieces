import { Suspense } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

import { LoadingScreen } from '@/components/custom/loading-screen';
import { useTelemetry } from '@/components/providers/telemetry-provider';
import { lazyWithRetry } from '@/lib/lazy-with-retry';

import { authenticationSession } from '../../lib/authentication-session';

const LoggedInSessionBoundary = lazyWithRetry(
  () =>
    import('./logged-in-session-boundary').then((m) => ({
      default: m.LoggedInSessionBoundary,
    })),
  'logged-in-session-boundary',
);

type AllowOnlyLoggedInUserOnlyGuardProps = {
  children: React.ReactNode;
};
export const AllowOnlyLoggedInUserOnlyGuard = ({
  children,
}: AllowOnlyLoggedInUserOnlyGuardProps) => {
  const { reset } = useTelemetry();
  const location = useLocation();
  if (!authenticationSession.isLoggedIn()) {
    authenticationSession.logOut();
    reset();
    const searchParams = new URLSearchParams();
    searchParams.set('from', location.pathname + location.search);
    return <Navigate to={`/sign-in?${searchParams.toString()}`} replace />;
  }
  if (authenticationSession.isOnboarding()) {
    return <Navigate to="/create-platform" replace />;
  }
  return (
    <Suspense fallback={<LoadingScreen mode="fullscreen" />}>
      <LoggedInSessionBoundary>{children}</LoggedInSessionBoundary>
    </Suspense>
  );
};
