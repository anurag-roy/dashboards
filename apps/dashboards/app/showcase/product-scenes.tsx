'use client';

import type { ReactNode } from 'react';
import { ActivityIcon, ChartColumnIcon, ChevronDownIcon, LayoutGridIcon } from 'lucide-react';

import { products, type Product } from './products';
import { Chart } from './stageshow/chart';
import { Badge } from './stageshow/controls/Badge';
import { Button } from './stageshow/controls/Button';
import { Card } from './stageshow/parts/Card';
import { Meter } from './stageshow/parts/Meter';
import { Row } from './stageshow/parts/Row';
import { Stage } from './stageshow/stage';
import { Window } from './stageshow/window';
import './scenes.css';

const stageTokens = {
  '--ss-font': 'var(--font-sans), sans-serif',
  '--ss-radius-window': '12px',
  '--ss-radius-md': '8px',
};

const descriptions = {
  orbit: 'Orbit workspace overview with current usage, active users, and a rows-read chart.',
  audit: 'Audit reports with date and status filters and a bar chart of transaction amounts.',
  pulse: 'Pulse support dashboard with SLA performance, open tickets, and a ticket list.',
  nova: 'Nova gateway dashboard with request traffic, routing outcomes, and success rate.',
};

const orbitDays = [
  36_810, 37_240, 42_630, 40_180, 44_360, 47_840, 43_460, 50_510, 48_200, 51_320, 47_210, 55_645, 53_970, 61_640,
];
const orbitTotal = orbitDays.reduce((sum, value) => sum + value, 0);
const orbitChartMax = 72_000;
const formatNumber = new Intl.NumberFormat('en-US');
const collectionScenes = {
  orbit: OrbitWindow,
  audit: AuditWindow,
  pulse: PulseWindow,
  nova: NovaWindow,
};

export function ProductScene({ product }: { product: Product }) {
  const Scene = collectionScenes[product];

  return (
    <div className='product-preview' data-scene={product} role='img' aria-label={descriptions[product]}>
      <div inert aria-hidden='true'>
        <Stage
          width={564}
          height={326}
          compact={{ below: 454, width: 358, height: 326 }}
          className='preview-stage'
          tokens={stageTokens}
          accent='var(--showcase-product-accent)'
          fidelity='realistic'
        >
          {(_, __, layout) => <Scene compact={layout === 'compact'} />}
        </Stage>
      </div>
    </div>
  );
}

function OrbitWindow({ compact }: { compact: boolean }) {
  return (
    <PreviewWindow product='orbit'>
      <div className='preview-content'>
        <div className='preview-section-title'>
          <ActivityIcon /> Current billing cycle
        </div>
        <div className='preview-metrics'>
          <Metric label='Usage' value='68.1%' meter={0.681} />
          <Metric label='Active users' value='21.7%' meter={0.217} />
          {!compact && <Metric label='Current costs' value='$293.50' meter={0.586} />}
        </div>
        <Card pad='small' gap={8}>
          <div className='preview-card-heading'>
            <div className='preview-readout'>
              <span className='preview-label'>Rows read</span>
              <strong className='preview-value'>{formatNumber.format(orbitTotal)}</strong>
            </div>
            <span className='preview-label'>Last 14 days</span>
          </div>
          <div className='preview-plot'>
            <Chart data={orbitDays} width={compact ? 274 : 404} height={62} max={orbitChartMax} />
          </div>
          <div className='preview-axis'>
            <span>May 2</span>
            <span>May 15</span>
          </div>
        </Card>
      </div>
    </PreviewWindow>
  );
}

const spend = [23, 28, 27, 35, 39, 37, 32, 36, 29, 24, 17, 18, 16, 19, 23, 27, 33, 45, 51, 63, 57, 69, 65, 59, 52, 48];

function AuditWindow({ compact }: { compact: boolean }) {
  return (
    <PreviewWindow product='audit'>
      <div className='preview-content'>
        <div className='preview-heading'>
          <div className='preview-section-title'>
            <ChartColumnIcon /> Reports
          </div>
          {!compact && <span className='preview-label'>14 Jul 2026</span>}
        </div>
        <div className='preview-filters'>
          <Button size='small' variant='tertiary' trailingIcon={<ChevronDownIcon />}>
            Last 90 days
          </Button>
          <Button size='small' variant='tertiary' trailingIcon={<ChevronDownIcon />}>
            All statuses
          </Button>
        </div>
        <Card pad='small' gap={8}>
          <div className='preview-card-heading'>
            <div className='preview-readout'>
              <span className='preview-label'>Total transaction amount</span>
              <strong className='preview-value'>$335,501</strong>
            </div>
          </div>
          <div className='preview-plot'>
            <Chart kind='bars' data={spend} width={compact ? 274 : 404} height={68} max={76} />
          </div>
          <div className='preview-axis'>
            <span>Apr 16</span>
            <span>May 15</span>
            <span>Jun 14</span>
            <span>Jul 14</span>
          </div>
        </Card>
      </div>
    </PreviewWindow>
  );
}

function PulseWindow({ compact }: { compact: boolean }) {
  return (
    <PreviewWindow product='pulse'>
      <div className='preview-content'>
        <div className='preview-heading'>
          <div className='preview-section-title'>
            <ActivityIcon /> Support dashboard
          </div>
          {!compact && (
            <Button size='small' variant='primary'>
              Create ticket
            </Button>
          )}
        </div>
        <div className='preview-metrics'>
          <Metric label='Current tickets' value='247' meter={0.82} />
          <Metric label='Within SLA' value='83.3%' meter={0.833} />
        </div>
        <Card pad='small' gap={0} className='preview-tickets'>
          <Row pad={8} title='Fraud report' meta={<Badge tone='accent'>In progress</Badge>} />
          <Row pad={8} title='Coverage question' meta={<Badge tone='success'>Resolved</Badge>} />
          <Row pad={8} title='New quote' meta={<Badge tone='danger'>Escalated</Badge>} />
        </Card>
      </div>
    </PreviewWindow>
  );
}

const gatewayTraffic = [52, 59, 51, 48, 33, 43, 57, 54, 41, 26, 48, 51, 60, 29, 41, 57, 48, 60, 44, 38, 52, 64];
const gatewayPrimary = [33, 36, 34, 28, 19, 21, 34, 31, 18, 12, 29, 37, 35, 15, 24, 37, 30, 36, 24, 21, 35, 43];

function NovaWindow({ compact }: { compact: boolean }) {
  const width = compact ? 274 : 404;

  return (
    <PreviewWindow product='nova'>
      <div className='preview-content'>
        <div className='preview-heading'>
          <div className='preview-section-title'>
            <LayoutGridIcon /> Gateway health
          </div>
          <Badge dot tone='success'>
            Healthy
          </Badge>
        </div>
        <div className='preview-metrics'>
          <Metric label='Requests' value='515.6K' />
          <Metric label='Success rate' value='99.37%' />
          {!compact && <Metric label='P95 latency' value='1.65s' />}
        </div>
        <Card pad='small' gap={10}>
          <div className='preview-panel-title'>Traffic and routing outcomes</div>
          <div className='preview-plot preview-stacked'>
            <Chart kind='bars' data={gatewayTraffic} width={width} height={87} max={69} />
            <Chart kind='bars' data={gatewayPrimary} width={width} height={87} max={69} />
          </div>
          <div className='preview-legend'>
            <span>Primary route</span>
            <span>Cache served</span>
          </div>
        </Card>
      </div>
    </PreviewWindow>
  );
}

function PreviewWindow({ product, children }: { product: Product; children: ReactNode }) {
  return (
    <Window
      chrome='hairline'
      url={new URL(products[product].href).hostname}
      className='preview-window'
      body={{ className: 'preview-window-body' }}
    >
      {children}
    </Window>
  );
}

function Metric({ label, value, meter }: { label: string; value: string; meter?: number }) {
  return (
    <Card pad='small' gap={7} className='preview-metric'>
      <span className='preview-label'>{label}</span>
      <strong className='preview-metric-value'>{value}</strong>
      {meter !== undefined && <Meter value={meter} />}
    </Card>
  );
}
