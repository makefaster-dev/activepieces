import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { createFlowQueryKeys } from '@/features/flows/hooks/flow-query-keys';

export const AfterImportFlowRedirect = () => {
  const { flowId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  useEffect(() => {
    if (flowId) {
      queryClient.removeQueries({
        queryKey: createFlowQueryKeys({
          flowId,
          versionId: undefined,
        }),
      });
    }
    navigate(`/flows/${flowId}`, { replace: true });
  }, []);
  return <></>;
};
