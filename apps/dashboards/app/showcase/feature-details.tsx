'use client';

import Image from 'next/image';
import { ListFilterIcon } from 'lucide-react';

import { FeatureStage, featureTransactions } from './feature-scenes';
import type { Act } from './stageshow/act';
import { Badge } from './stageshow/controls/Badge';
import { Button } from './stageshow/controls/Button';
import { Roll } from './stageshow/motion/Roll';
import { Row } from './stageshow/parts/Row';
import { Window } from './stageshow/window';
import './feature-details.css';

const stackTechnologies = [
  { id: 'nextjs', name: 'Next.js', darkLogo: true },
  { id: 'shadcn', name: 'shadcn/ui', darkLogo: true },
  { id: 'base-ui', name: 'Base UI', darkLogo: true },
  { id: 'tailwind', name: 'Tailwind CSS', darkLogo: false },
  { id: 'recharts', name: 'Recharts', darkLogo: true },
  { id: 'tanstack', name: 'TanStack Table', darkLogo: true },
] as const;

type StackState = { active: (typeof stackTechnologies)[number]['id'] | null };
type PolishState = { focused: boolean; filtered: boolean };

const stackRest: StackState = { active: null };
const polishStart: PolishState = { focused: false, filtered: false };
const polishPoster: PolishState = { focused: true, filtered: true };

async function highlightStack(act: Act<StackState>) {
  await act.wait(600);
  for (const { id } of stackTechnologies) {
    act.mark(id);
    await act.set({ active: id });
    await act.wait(1000);
  }
  await act.set(stackRest);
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
      description='Logos for Next.js, shadcn/ui, Base UI, Tailwind CSS, Recharts, and TanStack Table.'
      kind='stack'
      width={464}
      initial={stackRest}
      poster={stackRest}
      sequence={highlightStack}
    >
      {({ active }) => (
        <ul className='stack-logo-grid'>
          {stackTechnologies.map(({ id, name, darkLogo }) => (
            <li key={id} data-active={active === id || undefined}>
              <span className='stack-logo-mark' data-technology={id}>
                <Image
                  src={`/technology/${id}.svg`}
                  alt=''
                  width={42}
                  height={42}
                  className={darkLogo ? 'dark:hidden' : undefined}
                />
                {darkLogo && (
                  <Image
                    src={`/technology/${id}-dark.svg`}
                    alt=''
                    width={42}
                    height={42}
                    className='hidden dark:block'
                  />
                )}
              </span>
              <span>{name}</span>
            </li>
          ))}
        </ul>
      )}
    </FeatureStage>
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
