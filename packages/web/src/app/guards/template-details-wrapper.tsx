import { isNil } from '@activepieces/core-utils';
import { TemplateType } from '@activepieces/shared';
import { Suspense } from 'react';
import { Navigate, useParams, useLocation } from 'react-router-dom';

import { PageTitle } from '@/app/components/page-title';
import { ProjectDashboardLayout } from '@/app/components/project-layout';
import { LoadingScreen } from '@/components/custom/loading-screen';
import { templatesHooks } from '@/features/templates/hooks/templates-hook';
import { authenticationSession } from '@/lib/authentication-session';
import { lazyWithRetry } from '@/lib/lazy-with-retry';
import { FROM_QUERY_PARAM } from '@/lib/navigation-utils';

const TemplateDetailsPage = lazyWithRetry(
  () =>
    import('@/app/routes/templates/id').then((m) => ({
      default: m.TemplateDetailsPage,
    })),
  'template-details',
);

const ShareTemplate = lazyWithRetry(
  () =>
    import('@/features/templates').then((m) => ({
      default: m.ShareTemplate,
    })),
  'share-template',
);

const TemplateDetailsWrapper = () => {
  const { templateId } = useParams<{ templateId: string }>();
  const location = useLocation();
  const { data: template, isLoading } = templatesHooks.useTemplate(templateId!);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!template) {
    return <Navigate to="/templates" replace />;
  }

  const token = authenticationSession.getToken();
  const isNotAuthenticated = isNil(token);
  const useProjectLayout = template.type !== TemplateType.SHARED;

  if (isNotAuthenticated && useProjectLayout) {
    return (
      <Navigate
        to={`/sign-in?${FROM_QUERY_PARAM}=${location.pathname}${location.search}`}
        replace
      />
    );
  }

  const content = (
    <PageTitle title={template.name}>
      <Suspense fallback={<LoadingScreen />}>
        <TemplateDetailsPage template={template} />
      </Suspense>
    </PageTitle>
  );

  if (useProjectLayout) {
    return <ProjectDashboardLayout>{content}</ProjectDashboardLayout>;
  }

  return (
    <Suspense fallback={<LoadingScreen />}>
      <ShareTemplate template={template} />
    </Suspense>
  );
};

export { TemplateDetailsWrapper };
