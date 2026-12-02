import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SuiteScreen } from '@/components/website/algosuite-showcase';

export function HeroSection() {
    return (
        <section className="bg-background px-page pb-section pt-hero">
            <div className="site-container grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
                <div className="max-w-xl">
                    <h1 className="font-display text-display font-semibold leading-tight tracking-tight">
                        One system for sales, stock and accounts
                    </h1>
                    <p className="mt-5 text-lg leading-8 text-foreground/70">
                        AlgoSuite is the cloud ERP from UnityAlgo. Sales, inventory, purchasing, accounting and
                        your team&rsquo;s records share one set of numbers, so nobody reconciles spreadsheets at month-end.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button asChild size="lg">
                            <Link href="/register">
                                Start free trial <ArrowRight className="ml-1 size-4" />
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline">
                            <Link href="/products/algosuite">Explore AlgoSuite</Link>
                        </Button>
                    </div>
                </div>

                <SuiteScreen shot="desktop" label="AlgoSuite desktop" priority />
            </div>
        </section>
    );
}
