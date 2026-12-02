import Link from 'next/link';
import { ArrowUpRight, Boxes, CircleDollarSign, Factory, ShoppingBag, ShoppingCart, UserRound } from 'lucide-react';
import { algoSuitePath } from '@/lib/algosuite-industries';

const modules = [
    { name: 'Selling and POS', icon: ShoppingBag, text: 'Quotations, customer orders, point-of-sale checkout, invoices and payments, linked to stock and accounting.' },
    { name: 'Procurement', icon: ShoppingCart, text: 'Purchase requests, supplier quotations, purchase orders and receipts in one trail.' },
    { name: 'Stock', icon: Boxes, text: 'Items across warehouses, with receipts, transfers and replenishment planning.' },
    { name: 'Accounting', icon: CircleDollarSign, text: 'Invoices, bills, payments and expenses feeding the ledger as the work happens.' },
    { name: 'CRM', icon: UserRound, text: 'Leads, opportunities and follow-ups, kept next to the customer records sales already uses.' },
    { name: 'Manufacturing', icon: Factory, text: 'Bills of materials, work orders and production schedules tied to the materials you hold.' },
];

export function AlgoSuiteModules() {
    return (
        <section id="modules" aria-labelledby="modules-title" className="border-t border-border px-page py-section">
            <div className="site-container">
                <div className="max-w-2xl">
                    <h2 id="modules-title" className="text-3xl tracking-tight md:text-4xl">
                        Every department on the same records
                    </h2>
                    <p className="mt-3 leading-relaxed text-foreground/70">
                        A sale updates stock, raises the invoice and lands in the ledger without anyone re-typing it.
                        Start with the modules you need and add the rest when you do.
                    </p>
                </div>

                <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {modules.map(({ name, icon: Icon, text }) => (
                        <li key={name} className="border-t border-border pt-5">
                            <Icon className="size-6 text-logo-primary" strokeWidth={1.75} aria-hidden="true" />
                            <h3 className="mt-3 text-base font-semibold">{name}</h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-foreground/70">{text}</p>
                        </li>
                    ))}
                </ul>

                <Link href={algoSuitePath} className="mt-8 inline-flex items-center gap-1 text-sm font-semibold hover:underline">
                    See all modules <ArrowUpRight className="size-4" />
                </Link>
            </div>
        </section>
    );
}
