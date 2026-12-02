import Link from 'next/link';
import { ArrowUpRight, Boxes, Factory, Landmark, Store, Truck } from 'lucide-react';
import { industryPath, type IndustrySlug } from '@/lib/algosuite-industries';

const goals: { goal: string; industry: string; slug: IndustrySlug; icon: typeof Store }[] = [
    { goal: 'Sell in store with a POS', industry: 'Retail', slug: 'retail', icon: Store },
    { goal: 'Keep stock right across warehouses', industry: 'Logistics', slug: 'logistics', icon: Truck },
    { goal: 'Plan production from a bill of materials', industry: 'Manufacturing', slug: 'manufacturing', icon: Factory },
    { goal: 'Handle bulk orders and trade receivables', industry: 'Wholesale distribution', slug: 'distribution-and-wholesale', icon: Boxes },
    { goal: 'Bill clients and reconcile the bank', industry: 'Financial services', slug: 'financial-services', icon: Landmark },
];

export function AlgoSuiteStart() {
    return (
        <section aria-labelledby="start-title" className="border-t border-border px-page py-section">
            <div className="site-container">
                <h2 id="start-title" className="text-2xl tracking-tight md:text-3xl">
                    What do you need to run better?
                </h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {goals.map(({ goal, industry, slug, icon: Icon }) => (
                        <li key={slug}>
                            <Link
                                href={industryPath(slug)}
                                className="group flex h-full flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                                <Icon className="size-7 text-logo-primary" strokeWidth={1.75} aria-hidden="true" />
                                <span className="mt-4 block font-semibold leading-snug">{goal}</span>
                                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm text-foreground/70 group-hover:text-foreground">
                                    {industry} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
