module.exports = {
  apps: [
    {
      name: 'sanc',
      script: 'scripts/start.js',
      cwd: __dirname,
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      kill_timeout: 20000,
      env: { NODE_ENV: 'production' },
    },
    {
      name: 'sanc-export-worker',
      script: 'src/worker/exportWorker.js',
      cwd: __dirname,
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      kill_timeout: 90000,
      max_memory_restart: '900M',
      env: {
        NODE_ENV: 'production',
        EXPORT_WORKER_CONCURRENCY: '1',
        PDF_RENDER_CONCURRENCY: '1',
      },
    },
  ],
};
