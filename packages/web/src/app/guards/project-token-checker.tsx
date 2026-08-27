import { t } from 'i18next';
import React from 'react';
import { Navigate } from 'react-router-dom';
import { toast } from 'sonner';

import { projectCollectionUtils } from '@/features/projects/stores/project-collection';

import { authenticationSession } from '../../lib/authentication-session';

export const ProjectTokenChecker: React.FC<{
  projectId: string;
  children: React.ReactNode;
}> = ({ projectId, children }) => {
  const hasAccessToProject =
    projectCollectionUtils.useHasAccessToProject(projectId);

  if (!hasAccessToProject) {
    toast.error(t('Invalid Access'), {
      description: t(
        'You tried to access a project that you do not have access to.',
      ),
      duration: 10000,
    });
    return <Navigate to="/" replace />;
  }

  authenticationSession.switchToProject(projectId);

  return <>{children}</>;
};
