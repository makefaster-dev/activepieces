import type * as SentryType from '@sentry/react';

let sentryModule: typeof SentryType | null = null;
let initialized = false;

const pendingCaptures: {
  error: unknown;
  context?: Parameters<typeof SentryType.captureException>[1];
}[] = [];

function initialize({
  dsn,
  environment,
  release,
}: {
  dsn: string | undefined | null;
  environment?: string;
  release?: string;
}): void {
  if (!dsn || initialized) {
    return;
  }
  initialized = true;
  void import('@sentry/react').then((Sentry) => {
    sentryModule = Sentry;
    Sentry.init({
      dsn,
      environment,
      release,
    });
    const pending = pendingCaptures.splice(0, pendingCaptures.length);
    pending.forEach(({ error, context }) =>
      Sentry.captureException(error, context),
    );
  });
}

function capture(
  error: unknown,
  context?: Parameters<typeof SentryType.captureException>[1],
): void {
  if (!initialized) {
    return;
  }
  if (sentryModule) {
    sentryModule.captureException(error, context);
    return;
  }
  pendingCaptures.push({ error, context });
}

export const sentry = {
  initialize,
  capture,
  isInitialized: () => initialized,
};
