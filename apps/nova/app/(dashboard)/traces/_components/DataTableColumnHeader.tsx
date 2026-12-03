'use client';

import { type Column } from '@tanstack/react-table';
import { ChevronDown, ChevronUp, ChevronsUpDown } from 'lucide-react';
import { Button } from '@workspace/ui/components/button';

import { cn } from '@/lib/utils';

interface DataTableColumnHeaderProps<TData, TValue> {
  column: Column<TData, TValue>;
  title: string;
  align?: 'left' | 'right';
}

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  align = 'left',
}: DataTableColumnHeaderProps<TData, TValue>) {
  const sortState = column.getIsSorted();

  if (!column.getCanSort()) {
    return title;
  }

  return (
    <Button
      type='button'
      variant='ghost'
      size='sm'
      className={cn('gap-1.5 px-2 font-medium text-foreground', align === 'right' ? '-mr-2' : '-ml-2')}
      onClick={column.getToggleSortingHandler()}
    >
      {sortState === 'asc' ? (
        <ChevronUp className='size-3.5 shrink-0 text-foreground' aria-hidden='true' />
      ) : sortState === 'desc' ? (
        <ChevronDown className='size-3.5 shrink-0 text-foreground' aria-hidden='true' />
      ) : (
        <ChevronsUpDown className='size-3.5 shrink-0 text-muted-foreground' aria-hidden='true' />
      )}
      <span>{title}</span>
    </Button>
  );
}
