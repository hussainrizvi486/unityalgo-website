import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SuiteScreen } from '@/components/website/algosuite-showcase';
import { algoSuitePath } from '@/lib/algosuite-industries';
import type { Shot } from '@/lib/algosuite-screenshots';

const reasons: { question: string; answer: string; link: string; shot: Shot; label: string }[] = [
    {
        question: 'Still re-typing orders into your accounts?',
        answer:
            'Enter a sale, a bill or a payment once. It carries through stock and into the ledger, so the figures in a management report match the books.',
        link: 'See accounting',
        shot: 'finance',
        label: 'Accounts dashboard',
    },
    {
        question: 'Never quite sure what is in stock?',
        answer:
            'See what is on hand, reserved and on its way for every warehouse, next to purchase receipts and delivery trends. Sales and the warehouse work from the same numbers.',
        link: 'See stock management',
        shot: 'inventory',
        label: 'Stock dashboard',
    },
    {
        question: 'Counter sales that stop when the internet does?',
        answer:
            'The point of sale queues sales while offline and syncs them later. Shifts, returns, discounts and cash counts are handled at the till, then post to stock and accounts.',
        link: 'See point of sale',
        shot: 'pos',
        label: 'Point of sale',
    },
];

export function AlgoSuiteWhy() {
    return (
        <section aria-labelledby="why-title" className="border-t border-border bg-muted px-page py-section">
            <div className="site-container">
                <h2 id="why-title" className="max-w-2xl text-3xl tracking-tight md:text-4xl">
                    Why teams choose AlgoSuite
                </h2>
                <div className="mt-12 space-y-16 lg:space-y-20">
                    {reasons.map((reason, index) => (
                        <div key={reason.question} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                            <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                                <h3 className="text-2xl font-semibold leading-snug tracking-tight">{reason.question}</h3>
                                <p className="mt-3 max-w-lg leading-relaxed text-foreground/70">{reason.answer}</p>
                                <Link href={algoSuitePath} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold hover:underline">
                                    {reason.link} <ArrowUpRight className="size-4" aria-hidden="true" />
                                </Link>
                            </div>
                            <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                                <SuiteScreen shot={reason.shot} label={reason.label} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
