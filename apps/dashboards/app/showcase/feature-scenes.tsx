'use client';

import { useState, type ReactNode } from 'react';
import { ChevronDownIcon, MonitorIcon, PlayIcon, SquareIcon } from 'lucide-react';

import { Button as SiteButton } from '@workspace/ui/components/button';

import { productOrder, products, type Product } from './products';
import type { Act, Script } from './stageshow/act';
import { Badge } from './stageshow/controls/Badge';
import { Button } from './stageshow/controls/Button';
import { Card } from './stageshow/parts/Card';
import { Meter } from './stageshow/parts/Meter';
import { Row } from './stageshow/parts/Row';
import type { Rect } from './stageshow/measure';
import { Phone } from './stageshow/phone';
import { Stage } from './stageshow/stage';
import { Window } from './stageshow/window';
import './feature-scenes.css';

const featureTokens = {
  '--ss-font': 'var(--font-sans), sans-serif',
  '--ss-radius-window': '12px',
};

type ResponsiveState = { layout: 'desktop' | 'narrow' | 'phone' };
type ThemeState = { product: Product };

const desktop: ResponsiveState = { layout: 'desktop' };
const phone: ResponsiveState = { layout: 'phone' };
const firstTheme: ThemeState = { product: 'orbit' };
const lastTheme: ThemeState = { product: 'nova' };

export const featureTransactions = [
  { name: 'Central Rail', type: 'Travel', amount: '$84.00', status: 'Approved', tone: 'success' },
  { name: 'Paper & Co.', type: 'Office supplies', amount: '$36.50', status: 'Pending', tone: 'warning' },
  { name: 'Juniper Hotel', type: 'Travel', amount: '$218.00', status: 'Approved', tone: 'success' },
] as const;

async function resizeViewport(act: Act<ResponsiveState>) {
  await act.wait(1800);
  act.mark('narrow');
  await act.set({ layout: 'narrow' });
  await act.wait(1400);
  act.mark('phone');
  await act.set({ layout: 'phone' });
  await act.wait(2600);
  act.mark('desktop');
  await act.set(desktop);
  await act.wait(1100);
}

async function cycleThemes(act: Act<ThemeState>) {
  for (const product of [...productOrder.slice(1), firstTheme.product]) {
    await act.wait(2200);
    act.mark(product);
    await act.set({ product });
  }
}

export function ResponsivePreview() {
  return (
    <FeatureStage
      label='Responsive layouts'
      description='An expense table narrows and the same transactions appear as cards on a phone.'
      kind='responsive'
      width={650}
      initial={desktop}
      poster={phone}
      sequence={resizeViewport}
    >
      {(state, compact) => (
        <div className='feature-device-pair' data-viewport={state.layout} data-product='audit'>
          <Window
            chrome='hairline'
            url='audit.anuragroy.dev'
            className='feature-desktop'
            body={{ className: 'feature-table' }}
          >
            <div className='feature-window-title'>
              <strong>Transactions</strong>
              <span>
                <MonitorIcon /> Desktop
              </span>
            </div>
            <div className='feature-table-head'>
              <span>Merchant</span>
              <span>Category</span>
              <span>Status</span>
              <span>Amount</span>
            </div>
            {featureTransactions.map((expense) => (
              <div className='feature-table-row' key={expense.name}>
                <strong>{expense.name}</strong>
                <span>{expense.type}</span>
                <Badge tone={expense.tone}>{expense.status}</Badge>
                <span>{expense.amount}</span>
              </div>
            ))}
            <div className='feature-table-footer'>3 transactions</div>
          </Window>
          <Phone className='feature-phone' width={compact ? 236 : 250} wallpaper='var(--background)'>
            <div className='feature-phone-content'>
              <div className='feature-phone-title'>Transactions</div>
              <div className='feature-phone-list'>
                {featureTransactions.map((expense) => (
                  <Card key={expense.name} pad='large'>
                    <Row
                      pad={0}
                      title={expense.name}
                      subtitle={`${expense.type} · ${expense.amount}`}
                      meta={<Badge tone={expense.tone}>{expense.status}</Badge>}
                    />
                  </Card>
                ))}
              </div>
            </div>
          </Phone>
        </div>
      )}
    </FeatureStage>
  );
}

export function ThemePreview() {
  return (
    <FeatureStage
      label='Shared components'
      description='The same report controls and usage card adopt the Orbit, Audit, Pulse, and Nova palettes.'
      kind='themes'
      width={464}
      initial={firstTheme}
      poster={lastTheme}
      sequence={cycleThemes}
    >
      {({ product }) => (
        <div className='feature-theme-stack' data-product={product}>
          <div className='feature-theme-tabs'>
            {productOrder.map((item) => (
              <span key={item} data-active={item === product || undefined} data-product={item}>
                {products[item].name}
              </span>
            ))}
          </div>
          <Card pad='large' gap={14} className='feature-theme-card'>
            <div className='feature-theme-heading'>
              <strong>Usage report</strong>
              <Button variant='tertiary' size='small' trailingIcon={<ChevronDownIcon />}>
                Last 30 days
              </Button>
            </div>
            <div className='feature-theme-metric'>
              <div>
                <span>Active workspaces</span>
                <strong>128</strong>
              </div>
              <Badge tone='accent'>+12%</Badge>
            </div>
            <Meter value={0.71} />
            <div className='feature-theme-action'>
              <span>Monthly usage</span>
              <Button variant='primary' size='small'>
                View report
              </Button>
            </div>
          </Card>
        </div>
      )}
    </FeatureStage>
  );
}

export function FeatureStage<State extends object>({
  label,
  description,
  kind,
  width,
  initial,
  poster,
  sequence,
  children,
}: {
  label: string;
  description: string;
  kind: 'responsive' | 'themes' | 'stack' | 'polish';
  width: number;
  initial: State;
  poster: State;
  sequence: Script<State>;
  children: (state: State, compact: boolean, rect: (name: string) => Rect) => ReactNode;
}) {
  const [playing, setPlaying] = useState(true);

  return (
    <div className='feature-preview' data-feature={kind}>
      <SiteButton
        type='button'
        variant='outline'
        size='icon-sm'
        className='feature-playback'
        aria-label={`${playing ? 'Stop' : 'Replay'} ${label.toLowerCase()} preview`}
        onClick={() => setPlaying((value) => !value)}
      >
        {playing ? <SquareIcon aria-hidden='true' /> : <PlayIcon aria-hidden='true' />}
      </SiteButton>
      <div role='img' aria-label={description}>
        <div inert aria-hidden='true'>
          <Stage
            width={width}
            height={320}
            compact={{
              below: width > 500 ? 510 : 410,
              width: 358,
              height: kind === 'responsive' ? 320 : 304,
            }}
            initial={initial}
            poster={poster}
            script={playing ? sequence : undefined}
            play='loop'
            keys={kind === 'polish' ? 'bottom-right' : undefined}
            fidelity='realistic'
            tokens={featureTokens}
            fill
          >
            {(state, rect, layout) => children(state, layout === 'compact', rect)}
          </Stage>
        </div>
      </div>
    </div>
  );
}
