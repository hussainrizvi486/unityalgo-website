import Link from 'next/link';
import { ArrowUpRight, Boxes, Factory, Landmark, Store, Truck } from 'lucide-react';
import { algoSuitePath, industries, industryPath } from '@/lib/algosuite-industries';

const icons = {
    retail: Store,
    logistics: Truck,
    manufacturing: Factory,
    'distribution-and-wholesale': Boxes,
    'financial-services': Landmark,
};

export function AlgoSuiteIndustries({ home = false }: { home?: boolean }) {
    return (
        <section id="industries" aria-labelledby="industries-title" className="site-section border-y border-border bg-muted">
            <div className="site-container grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-eyebrow text-logo-primary">AlgoSuite ERP</p>
                    <h2 id="industries-title" className="mt-2 text-3xl tracking-tight md:text-4xl">ERP modules by industry</h2>
                    <p className="mt-3 max-w-md leading-relaxed text-foreground/70">
                        See how a sale, shipment, production batch or client payment moves through the modules your team uses each day.
                    </p>
                    {home && (
                        <Link href={algoSuitePath} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold hover:underline">
                            Explore AlgoSuite <ArrowUpRight className="size-4" />
                        </Link>
                    )}
                </div>
                <ul className="divide-y divide-border border-y border-border">
                    {industries.map(({ slug, name, topics }) => {
                        const Icon = icons[slug];
                        return (
                            <li key={slug}>
                                <Link href={industryPath(slug)} className="group flex items-center gap-3 rounded-sm py-3 hover:bg-card focus-visible:outline-2">
                                    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-card text-logo-primary"><Icon className="size-5" /></span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-semibold">{name}</span>
                                        <span className="block text-sm text-foreground/70">{topics}</span>
                                    </span>
                                    <ArrowUpRight className="mr-2 size-4 shrink-0 text-muted-foreground group-hover:text-foreground" />
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
