import type { TaskConfig } from 'payload'
import { handler } from './sendInspectorMetricsReportHandler'

export const sendInspectorMetricsReport: TaskConfig<'sendInspectorMetricsReport'> = {
  slug: 'sendInspectorMetricsReport',
  label: 'Send inspector metrics report emails',
  retries: 1,
  outputSchema: [
    { name: 'recipients', type: 'number', required: true },
    { name: 'sent', type: 'number', required: true },
  ],
  // Report emails are suspended, so the daily run (cron '0 7 * * *', queue 'default') is not
  // scheduled. See the handler before restoring it.
  // schedule: [{ cron: '0 7 * * *', queue: 'default' }],
  handler,
}
