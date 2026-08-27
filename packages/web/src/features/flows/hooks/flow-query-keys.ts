const createFlowQueryKeys = ({
  flowId,
  versionId,
}: {
  flowId: string;
  versionId: string | undefined;
}) => ['flow', flowId, versionId];

export { createFlowQueryKeys };
