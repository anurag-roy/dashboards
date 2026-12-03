import { Button } from '@workspace/ui/components/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@workspace/ui/components/dropdown-menu';
import { toast } from '@workspace/ui/components/sonner';
import { Copy, Eye, MoreHorizontal } from 'lucide-react';

type TraceRowActionsProps = {
  traceId: string;
  onViewDetails: () => void;
};

export function TraceRowActions({ traceId, onViewDetails }: TraceRowActionsProps) {
  async function copyTraceId() {
    try {
      await navigator.clipboard.writeText(traceId);
      toast.success('Trace ID copied');
    } catch {
      toast.error('Could not copy trace ID');
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant='ghost' size='icon-sm' onClick={(event) => event.stopPropagation()} />}
      >
        <MoreHorizontal />
        <span className='sr-only'>Open menu</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end' onClick={(event) => event.stopPropagation()}>
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={onViewDetails}>
            <Eye />
            View details
          </DropdownMenuItem>
          <DropdownMenuItem onClick={copyTraceId}>
            <Copy />
            Copy trace ID
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
