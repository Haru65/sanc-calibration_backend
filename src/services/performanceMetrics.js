const metrics = {
  pdf: {
    active: 0,
    pending: 0,
    succeeded: 0,
    failed: 0,
    totalDurationMs: 0,
  },
};

const memorySnapshot = () => {
  const memory = process.memoryUsage();
  return {
    rssBytes: memory.rss,
    heapUsedBytes: memory.heapUsed,
    heapTotalBytes: memory.heapTotal,
    externalBytes: memory.external,
    arrayBuffersBytes: memory.arrayBuffers || 0,
  };
};

export const setPdfQueueDepth = ({ active, pending }) => {
  metrics.pdf.active = active;
  metrics.pdf.pending = pending;
};

export const recordPdfResult = ({ durationMs, success }) => {
  metrics.pdf.totalDurationMs += durationMs;
  metrics.pdf[success ? 'succeeded' : 'failed'] += 1;
};

export const getPerformanceSnapshot = () => {
  const completed = metrics.pdf.succeeded + metrics.pdf.failed;
  return {
    memory: memorySnapshot(),
    pdf: {
      ...metrics.pdf,
      averageDurationMs: completed
        ? Math.round(metrics.pdf.totalDurationMs / completed)
        : 0,
    },
    uptimeSeconds: Math.round(process.uptime()),
  };
};

