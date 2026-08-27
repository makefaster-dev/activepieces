import React, { Suspense } from 'react';

import { PageTitle } from '@/app/components/page-title';
import { RouteLoadingBar } from '@/components/custom/route-loading-bar';
import { lazyWithRetry } from '@/lib/lazy-with-retry';

import { ProjectDashboardLayout } from '../components/project-layout';
import { TemplateDetailsWrapper } from '../guards/template-details-wrapper';

import NotFoundPage from './404-page';
import { RedirectPage } from './redirect';

const AuthenticatePage = lazyWithRetry(
  () => import('./authenticate'),
  'authenticate',
);
const EmbedPage = lazyWithRetry(
  () => import('./embed').then((m) => ({ default: m.EmbedPage })),
  'embed',
);
const EmbeddedConnectionDialog = lazyWithRetry(
  () =>
    import('./embed/embedded-connection-dialog').then((m) => ({
      default: m.EmbeddedConnectionDialog,
    })),
  'embedded-connection-dialog',
);
const EmbeddedMcpAuthorizeDialog = lazyWithRetry(
  () =>
    import('./embed/embedded-mcp-authorize-dialog').then((m) => ({
      default: m.EmbeddedMcpAuthorizeDialog,
    })),
  'embedded-mcp-authorize-dialog',
);
const EmbeddedMcpSettingsDialog = lazyWithRetry(
  () =>
    import('./embed/embedded-mcp-settings-dialog').then((m) => ({
      default: m.EmbeddedMcpSettingsDialog,
    })),
  'embedded-mcp-settings-dialog',
);
const McpAuthorizePage = lazyWithRetry(
  () =>
    import('./mcp-authorize').then((m) => ({ default: m.McpAuthorizePage })),
  'mcp-authorize',
);

const ChatPage = lazyWithRetry(
  () => import('./chat').then((m) => ({ default: m.ChatPage })),
  'public-chat',
);
const FormPage = lazyWithRetry(
  () => import('./forms').then((m) => ({ default: m.FormPage })),
  'public-form',
);
const TemplatesPage = lazyWithRetry(
  () => import('./templates').then((m) => ({ default: m.TemplatesPage })),
  'public-templates',
);

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<RouteLoadingBar />}>{children}</Suspense>;
}

export const publicRoutes = [
  {
    path: '/embed',
    element: (
      <SuspenseWrapper>
        <EmbedPage />
      </SuspenseWrapper>
    ),
  },
  {
    path: '/embed/connections',
    element: (
      <SuspenseWrapper>
        <EmbeddedConnectionDialog />
      </SuspenseWrapper>
    ),
  },
  {
    path: '/embed/mcp',
    element: (
      <SuspenseWrapper>
        <EmbeddedMcpSettingsDialog />
      </SuspenseWrapper>
    ),
  },
  {
    path: '/embed/mcp-authorize',
    element: (
      <SuspenseWrapper>
        <EmbeddedMcpAuthorizeDialog />
      </SuspenseWrapper>
    ),
  },
  {
    path: '/authenticate',
    element: (
      <SuspenseWrapper>
        <AuthenticatePage />
      </SuspenseWrapper>
    ),
  },
  {
    path: '/templates',
    element: (
      <ProjectDashboardLayout>
        <PageTitle title="Templates">
          <SuspenseWrapper>
            <TemplatesPage />
          </SuspenseWrapper>
        </PageTitle>
      </ProjectDashboardLayout>
    ),
  },
  {
    path: '/templates/:templateId',
    element: <TemplateDetailsWrapper />,
  },
  {
    path: '/forms/:flowId',
    element: (
      <PageTitle title="Forms">
        <SuspenseWrapper>
          <FormPage />
        </SuspenseWrapper>
      </PageTitle>
    ),
  },
  {
    path: '/chats/:flowId',
    element: (
      <PageTitle title="Chats">
        <SuspenseWrapper>
          <ChatPage />
        </SuspenseWrapper>
      </PageTitle>
    ),
  },
  {
    path: '/mcp-authorize',
    element: (
      <PageTitle title="Authorize">
        <SuspenseWrapper>
          <McpAuthorizePage />
        </SuspenseWrapper>
      </PageTitle>
    ),
  },
  {
    path: '/redirect',
    element: <RedirectPage></RedirectPage>,
  },
  {
    path: '/404',
    element: (
      <PageTitle title="Not Found">
        <NotFoundPage />
      </PageTitle>
    ),
  },
];
