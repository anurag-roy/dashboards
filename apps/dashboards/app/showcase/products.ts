import { siteConfig } from '@/app/siteConfig';

export const products = {
  orbit: {
    name: 'Orbit',
    category: 'Usage and billing',
    description: 'Usage charts with date comparisons, a configurable data table, and workspace billing screens.',
    href: siteConfig.baseLinks.orbit,
  },
  audit: {
    name: 'Audit',
    category: 'Expense reporting',
    description: 'Filterable spend reports, transaction details, and screens for managing expense policies.',
    href: siteConfig.baseLinks.audit,
  },
  pulse: {
    name: 'Pulse',
    category: 'Customer support',
    description: 'A support queue with SLA charts, a multi-step ticket form, and a cohort retention heatmap.',
    href: siteConfig.baseLinks.pulse,
  },
  nova: {
    name: 'Nova',
    category: 'AI gateway monitoring',
    description: 'A gateway overview, request trace explorer, and model comparisons for cost and latency.',
    href: siteConfig.baseLinks.nova,
  },
} as const;

export type Product = keyof typeof products;

export const productOrder = ['orbit', 'audit', 'pulse', 'nova'] as const satisfies readonly Product[];

export const templatePrice = '$99';
