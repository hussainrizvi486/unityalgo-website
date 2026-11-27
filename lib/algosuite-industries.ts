export const algoSuitePath = '/products/algosuite';

export const industries = [
    { slug: 'retail', name: 'Retail', topics: 'Retail and restaurant POS, inventory and sales reporting' },
    { slug: 'financial-services', name: 'Financial Services', topics: 'Client billing, bank reconciliation and financial reporting' },
    { slug: 'logistics', name: 'Logistics', topics: 'Warehouse receipts, stock transfers and dispatch' },
    { slug: 'manufacturing', name: 'Manufacturing', topics: 'Bills of materials, work orders and quality checks' },
    { slug: 'distribution-and-wholesale', name: 'Wholesale Distribution', topics: 'Bulk orders, purchasing and trade receivables' },
] as const;

export type IndustrySlug = (typeof industries)[number]['slug'];

export function industryPath(slug: IndustrySlug) {
    return `${algoSuitePath}/industries/${slug}`;
}
