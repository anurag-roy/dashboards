'use client';

import { useTheme } from 'next-themes';
import { Toaster as Sonner, toast, type ToasterProps } from 'sonner';

function safeAreaOffset(offset: number) {
  return {
    top: `calc(${offset}px + var(--safe-area-top, 0px))`,
    right: `calc(${offset}px + var(--safe-area-right, 0px))`,
    bottom: `calc(${offset}px + var(--safe-area-bottom, 0px))`,
    left: `calc(${offset}px + var(--safe-area-left, 0px))`,
  };
}

const desktopOffset = safeAreaOffset(24);
const mobileOffset = safeAreaOffset(16);

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className='toaster group'
      offset={desktopOffset}
      mobileOffset={mobileOffset}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)',
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: 'cn-toast',
          closeButton: '!right-0 !left-auto !translate-x-1/2',
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
