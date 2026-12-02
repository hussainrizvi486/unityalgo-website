'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, BarChart3, Banknote, Calculator, ShoppingCart, TrendingUp, Truck, UserRound, Users, type LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Where each tile sits, in percent of the diagram. The connector lines below follow the same positions.
const TILES: { label: string; icon: LucideIcon; left: number; top: number }[] = [
    { label: 'Finance', icon: Banknote, left: 38, top: 4 },
    { label: 'Sales and POS', icon: Calculator, left: 62, top: 22 },
    { label: 'CRM', icon: Users, left: 82, top: 22 },
    { label: 'People', icon: UserRound, left: 38, top: 40 },
    { label: 'Stock and delivery', icon: Truck, left: 6, top: 60 },
    { label: 'Analytics', icon: TrendingUp, left: 62, top: 60 },
    { label: 'Purchasing', icon: ShoppingCart, left: 38, top: 80 },
    { label: 'Reports', icon: BarChart3, left: 82, top: 80 },
];

// Connections in the diagram's 100 x 120 coordinate space (a tile is 18 x 18).
const LINKS = [
    'M47 22.8 V48',
    'M62 35.4 H18 Q15 35.4 15 38.4 V72',
    'M47 66 V96',
    'M56 57 H68 Q71 57 71 60 V72',
    'M71 90 V94 H91 V96',
];

/** A dot of "data" that travels one connection again and again, starting `delay` seconds after it mounts. */
function Pulse({ d, delay }: { d: string; delay: number }) {
    const path = useRef<SVGPathElement>(null);
    const dot = useRef<SVGCircleElement>(null);
    useEffect(() => {
        const line = path.current;
        const circle = dot.current;
        if (!line || !circle) return;
        const length = line.getTotalLength();
        const travel = 3200;
        const start = performance.now() + delay * 1000;
        let frame = 0;
        const tick = (now: number) => {
            if (now >= start) {
                const t = ((now - start) % travel) / travel;
                const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
                const point = line.getPointAtLength(eased * length);
                circle.setAttribute('cx', String(point.x));
                circle.setAttribute('cy', String(point.y));
                circle.setAttribute('opacity', String(Math.sin(Math.PI * t) * 0.9));
            }
            frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [d, delay]);
    return (
        <>
            <path ref={path} d={d} stroke="none" />
            <circle ref={dot} r="1" cx="0" cy="0" opacity="0" fill="var(--foreground)" stroke="none" />
        </>
    );
}

const rise = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-12%' },
    transition: { duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] as const },
});

/** Landing page banner for AlgoSuite, on the site's dark stage: the pitch on the left, the modules as a connected diagram on the right. */
export function AlgoSuiteSuite() {
    const still = useReducedMotion();
    // The pulses start counting from the moment the diagram scrolls into view, not from page load.
    const [live, setLive] = useState(false);
    return (
        <section id="algosuite" aria-labelledby="algosuite-suite-title" className="dark relative scroll-mt-24 overflow-hidden bg-stage text-foreground">
            <div aria-hidden="true" className="glow pointer-events-none absolute -top-1/3 right-0 h-[140%] w-3/5 opacity-60" />
            <div aria-hidden="true" className="lamp pointer-events-none absolute inset-0 animate-drift opacity-70" />
            <div className="site-container site-gutters relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
                <div>
                    <motion.h2 {...rise(0)} id="algosuite-suite-title" className="max-w-xl text-title font-semibold">
                        A fully integrated suite for your whole business
                    </motion.h2>
                    <motion.p {...rise(0.12)} className="mt-6 max-w-xl text-lede text-muted-foreground">
                        AlgoSuite is the cloud ERP we build and host ourselves. Accounting, stock, sales, purchasing, CRM and your team&rsquo;s
                        records live in one connected system, so every department works from the same numbers.
                    </motion.p>
                    <motion.div {...rise(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button asChild size="lg">
                            <Link href="/products/algosuite">Learn more</Link>
                        </Button>
                        <Button asChild size="lg" variant="ghost">
                            <Link href="/register">Get started <ArrowRight /></Link>
                        </Button>
                    </motion.div>
                </div>

                <motion.div aria-hidden="true" onViewportEnter={() => setLive(true)} viewport={{ once: true, margin: '-12%' }} className="relative mx-auto aspect-5/6 w-full max-w-md lg:max-w-lg">
                    <svg viewBox="0 0 100 120" className="absolute inset-0 size-full text-border" fill="none" stroke="currentColor" strokeWidth="0.5">
                        {LINKS.map((d, index) => (
                            <motion.path
                                key={d}
                                d={d}
                                initial={still ? false : { pathLength: 0, opacity: 0 }}
                                whileInView={{ pathLength: 1, opacity: 1 }}
                                viewport={{ once: true, margin: '-12%' }}
                                transition={{ duration: 1, delay: 0.5 + index * 0.18, ease: 'easeInOut' }}
                            />
                        ))}
                        {/* A pulse of "data" travelling each connection, once the lines have drawn. */}
                        {!still && live && LINKS.map((d, index) => <Pulse key={d} d={d} delay={2.2 + index * 0.7} />)}
                    </svg>
                    {TILES.map((tile, index) => (
                        <motion.div
                            key={tile.label}
                            initial={still ? false : { opacity: 0, scale: 0.7, y: 14 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: '-12%' }}
                            transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.15 + index * 0.1 }}
                            className="absolute w-[18%]"
                            style={{ left: `${tile.left}%`, top: `${tile.top}%` }}
                        >
                            <div
                                className="tile-float grid aspect-square place-items-center rounded-xl border bg-card shadow-lift transition-colors hover:border-foreground/30"
                                style={{ animationDelay: `${-index * 0.8}s` }}
                            >
                                <tile.icon className="size-1/2 text-foreground" strokeWidth={1.5} />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
