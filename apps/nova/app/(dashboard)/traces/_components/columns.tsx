import type { ColumnDef } from '@tanstack/react-table';
import { Badge } from '@workspace/ui/components/badge';
import { cn } from '@workspace/ui/lib/utils';

import type { Trace } from '@/lib/data/traces';
import { modelMap } from '@/lib/data/models';
import { formatters, relativeTime } from '@/lib/utils';
import { CopyButton } from '@workspace/ui/components/copy-button';
import { DataTableColumnHeader } from './DataTableColumnHeader';
import { ProviderLogo } from '@/components/ProviderLogo';
import { RouteOutcomeBadge } from './RouteOutcomeBadge';
import { TraceRowActions } from './TraceRowActions';

export const columns: ColumnDef<Trace>[] = [
  {
    accessorKey: 'timestamp',
    header: ({ column }) => <DataTableColumnHeader column={column} title='Trace' />,
    cell: ({ row }) => {
      const { traceId, timestamp } = row.original;
      return (
        <div className='flex flex-col items-start'>
          <time suppressHydrationWarning dateTime={timestamp} title={timestamp}>
            {relativeTime(timestamp)}
          </time>
          <div className='flex items-center gap-1.5'>
            <span className='font-mono text-xs text-muted-foreground' title={traceId}>
              {traceId.slice(0, 8)}...{traceId.slice(-4)}
            </span>
            <CopyButton value={traceId} className='size-6 text-muted-foreground/50 hover:text-foreground' />
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: 'model',
    header: ({ column }) => <DataTableColumnHeader column={column} title='Model' />,
    cell: ({ row }) => {
      const modelId = row.getValue('model') as string;
      const model = modelMap[modelId];
      return (
        <div className='flex items-center gap-2'>
          <ProviderLogo providerId={model?.providerId ?? 'openai'} size={14} />
          <span className='text-sm wrap-anywhere whitespace-normal text-foreground'>{model?.name ?? modelId}</span>
        </div>
      );
    },
    filterFn: (row, id, value: string[]) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: 'routeOutcome',
    header: ({ column }) => <DataTableColumnHeader column={column} title='Route' />,
    cell: ({ row }) => (
      <div className='flex flex-col items-start gap-1'>
        <RouteOutcomeBadge outcome={row.original.routeOutcome} />
        <span className='text-xs text-muted-foreground tabular-nums'>
          {row.original.attempts.length === 0
            ? `${row.original.gatewayLatencyMs}ms edge`
            : `${row.original.attempts.length} ${row.original.attempts.length === 1 ? 'attempt' : 'attempts'}`}
        </span>
      </div>
    ),
  },
  {
    id: 'tokens',
    accessorFn: (row) => row.promptTokens + row.completionTokens,
    header: ({ column }) => <DataTableColumnHeader column={column} title='Tokens' align='right' />,
    cell: ({ row }) => (
      <span className='text-right text-sm text-foreground tabular-nums'>
        {formatters.number(row.original.promptTokens)} / {formatters.number(row.original.completionTokens)}
      </span>
    ),
    meta: { className: 'text-right' },
  },
  {
    accessorKey: 'latencyMs',
    header: ({ column }) => <DataTableColumnHeader column={column} title='Latency' align='right' />,
    cell: ({ row }) => {
      const ms = row.getValue('latencyMs') as number;
      return (
        <span
          className={cn(
            'text-right text-sm tabular-nums',
            ms < 500
              ? 'text-emerald-600 dark:text-emerald-400'
              : ms < 1_000
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-destructive'
          )}
        >
          {ms.toLocaleString()}ms
        </span>
      );
    },
    meta: { className: 'text-right' },
  },
  {
    accessorKey: 'cost',
    header: ({ column }) => <DataTableColumnHeader column={column} title='Cost' align='right' />,
    cell: ({ row }) => (
      <span className='text-right text-sm text-foreground tabular-nums'>
        {formatters.currencyPrecise(row.getValue('cost'))}
      </span>
    ),
    meta: { className: 'text-right' },
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title='Status' />,
    cell: ({ row }) => {
      const status = row.getValue('status') as string;
      return (
        <Badge variant={status === 'success' ? 'default' : 'destructive'} className='rounded-full capitalize'>
          {status}
        </Badge>
      );
    },
    filterFn: (row, id, value: string[]) => {
      return value.includes(row.getValue(id));
    },
    meta: { className: 'pl-4' },
  },
  {
    id: 'actions',
    cell: ({ row, table }) => {
      const trace = row.original;
      const meta = table.options.meta as { onRowClick?: (trace: Trace) => void } | undefined;
      return <TraceRowActions traceId={trace.traceId} onViewDetails={() => meta?.onRowClick?.(trace)} />;
    },
  },
];
