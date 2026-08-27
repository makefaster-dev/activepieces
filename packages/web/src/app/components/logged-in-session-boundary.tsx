import { SocketProvider } from '@/components/providers/socket-provider';
import { projectCollectionUtils } from '@/features/projects/stores/project-collection';
import { flagsHooks } from '@/hooks/flags-hooks';
import { platformHooks } from '@/hooks/platform-hooks';

export const LoggedInSessionBoundary = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  platformHooks.useCurrentPlatform();
  flagsHooks.useFlags();
  projectCollectionUtils.useCurrentProject();
  return <SocketProvider>{children}</SocketProvider>;
};
