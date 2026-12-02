import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AlgoSuiteCta() {
    return (
        <section aria-labelledby="cta-title" className="bg-primary px-page py-16 text-primary-foreground md:py-20">
            <div className="site-container text-center">
                <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl tracking-tight md:text-4xl">
                    Try AlgoSuite with your own data
                </h2>
                <p className="mx-auto mt-3 max-w-xl leading-relaxed text-primary-foreground/70">
                    Start a free trial, or tell us how your business runs and we will show you the modules that fit.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <Button asChild size="lg" variant="secondary">
                        <Link href="/register">
                            Start free trial <ArrowRight className="ml-1 size-4" />
                        </Link>
                    </Button>
                    <Button asChild size="lg" variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                        <Link href="#contact">Talk to the team</Link>
                    </Button>
                </div>
            </div>
        </section>
    );
}
