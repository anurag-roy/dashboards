'use client';

import { type ReactNode } from 'react';
import { AppWindowIcon, ChartNoAxesCombinedIcon, LayersIcon, ListFilterIcon } from 'lucide-react';

import { FeatureStage, featureTransactions } from './feature-scenes';
import type { Act } from './stageshow/act';
import { Badge } from './stageshow/controls/Badge';
import { Button } from './stageshow/controls/Button';
import type { Rect } from './stageshow/measure';
import { Roll } from './stageshow/motion/Roll';
import { Card } from './stageshow/parts/Card';
import { Row } from './stageshow/parts/Row';
import { Window } from './stageshow/window';
import './feature-details.css';

type StackState = { phase: 'ready' | 'interface' | 'data' | 'connected' };
type PolishState = { focused: boolean; filtered: boolean };

const stackStart: StackState = { phase: 'ready' };
const stackPoster: StackState = { phase: 'connected' };
const polishStart: PolishState = { focused: false, filtered: false };
const polishPoster: PolishState = { focused: true, filtered: true };

async function traceStack(act: Act<StackState>) {
  for (const phase of ['interface', 'data', 'connected', 'ready'] as const) {
    await act.wait(1600);
    act.mark(phase);
    await act.set({ phase });
  }
}

async function filterTransactions(act: Act<PolishState>) {
  await act.wait(1100);
  await act.key('Tab');
  act.mark('focus');
  await act.set({ focused: true });
  await act.wait(760);
  await act.key('Enter');
  act.mark('filtered');
  await act.set({ filtered: true });
  await act.wait(2000);
  await act.key('Enter');
  act.mark('clear');
  await act.set({ filtered: false });
  await act.wait(450);
  await act.key('Tab');
  await act.set(polishStart);
}

export function StackPreview() {
  return (
    <FeatureStage
      label='Modern tech stack'
      description='Next.js connects the interface built with shadcn/ui, Base UI, and Tailwind CSS to data views built with Recharts and TanStack Table.'
      kind='stack'
      width={464}
      initial={stackStart}
      poster={stackPoster}
      sequence={traceStack}
    >
      {({ phase }, _, rect) => (
        <div className='stack-map' data-phase={phase}>
          <Card className='stack-board' pad='medium'>
            <div className='stack-framework' data-target='app'>
              <span className='stack-icon'>
                <AppWindowIcon />
              </span>
              <div>
                <strong>Next.js</strong>
                <span>App shell and routing</span>
              </div>
            </div>
            <div className='stack-leaves'>
              <StackGroup
                id='interface'
                title='Interface'
                icon={<LayersIcon />}
                tools={['shadcn/ui', 'Base UI', 'Tailwind CSS']}
              />
              <StackGroup
                id='data'
                title='Data views'
                icon={<ChartNoAxesCombinedIcon />}
                tools={['Recharts', 'TanStack Table']}
              />
            </div>
          </Card>
          <StackTraces app={rect('app')} ui={rect('interface')} data={rect('data')} />
        </div>
      )}
    </FeatureStage>
  );
}

function StackGroup({ id, title, icon, tools }: { id: string; title: string; icon: ReactNode; tools: string[] }) {
  return (
    <div className='stack-group' data-target={id}>
      <div className='stack-group-heading'>
        <span className='stack-icon'>{icon}</span>
        <strong>{title}</strong>
      </div>
      <ul className='stack-tools'>
        {tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
    </div>
  );
}

function StackTraces({ app, ui, data }: { app: Rect; ui: Rect; data: Rect }) {
  if (!app.width || !ui.width || !data.width) return null;
  const x = app.x + app.width / 2;
  const start = app.y + app.height;
  const junction = (start + ui.y) / 2;
  return (
    <svg className='stack-traces' aria-hidden='true'>
      {[
        { id: 'interface', target: ui },
        { id: 'data', target: data },
      ].map(({ id, target }) => {
        const center = target.x + target.width / 2;
        const turn = Math.sign(center - x) * 8;
        const path = `M ${x} ${start} V ${junction - 8} Q ${x} ${junction} ${x + turn} ${junction} H ${center - turn} Q ${center} ${junction} ${center} ${junction + 8} V ${target.y}`;
        return (
          <g key={id} data-route={id}>
            <path d={path} className='stack-trace-base' />
            <path d={path} className='stack-trace-signal' pathLength='100' />
            <circle cx={center} cy={target.y} r='3' />
          </g>
        );
      })}
    </svg>
  );
}

export function PolishPreview() {
  return (
    <FeatureStage
      label='Polished interactions'
      description='Keyboard focus lands on the approvals filter. Enter hides the pending transaction, updates the count, and restores the full list on the next press.'
      kind='polish'
      width={650}
      initial={polishStart}
      poster={polishPoster}
      sequence={filterTransactions}
    >
      {({ focused, filtered }) => (
        <Window
          chrome='hairline'
          url='audit.anuragroy.dev'
          className='polish-window'
          body={{ className: 'polish-content' }}
        >
          <div className='polish-heading'>
            <div className='polish-title'>Transactions</div>
            <span className='polish-count'>
              <Roll variant='fade'>{filtered ? '2' : '3'}</Roll> transactions
            </span>
          </div>
          <div className='polish-controls'>
            <Button
              className='polish-filter'
              variant={filtered ? 'primary' : 'secondary'}
              icon={<ListFilterIcon />}
              data-focused={focused || undefined}
            >
              Approved only
            </Button>
          </div>
          <div className='polish-list'>
            {featureTransactions.map((expense) => {
              const row = (
                <Row
                  key={expense.name}
                  pad={9}
                  title={expense.name}
                  subtitle={`${expense.type} · ${expense.amount}`}
                  meta={<Badge tone={expense.tone}>{expense.status}</Badge>}
                />
              );

              return expense.tone === 'warning' ? (
                <div key={expense.name} className='polish-pending' data-filtered={filtered || undefined}>
                  <div className='polish-pending-row'>{row}</div>
                </div>
              ) : (
                row
              );
            })}
          </div>
        </Window>
      )}
    </FeatureStage>
  );
}
