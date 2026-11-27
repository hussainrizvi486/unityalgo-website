import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { screenshots, type Shot } from '@/lib/algosuite-screenshots';

export function SuiteScreen({ shot, label, caption, priority = false }: {
    shot: Shot;
    label: string;
    caption?: string;
    priority?: boolean;
}) {
    const image = screenshots[shot];
    const preview = 'previewSrc' in image ? image.previewSrc : image.src;
    return (
        <figure className="suite-screen">
            <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size ${label} screenshot in a new tab`}>
                <span className="suite-screen-bar">
                    <strong>{label}</strong>
                    <Maximize2 className="size-4" aria-hidden="true" />
                </span>
                <Image
                    src={preview}
                    alt={image.alt}
                    width={image.width}
                    height={shot === 'desktop' ? 520 : image.height}
                    priority={priority}
                    unoptimized
                    className="suite-screen-image mx-auto"
                    style={{ maxWidth: image.width }}
                />
            </a>
            {caption && <figcaption>{caption}</figcaption>}
        </figure>
    );
}

type HeroProps = {
    context?: React.ReactNode;
    title: string;
    accent: string;
    description: string;
    primary: { href: string; label: string };
    secondary: { href: string; label: string };
    shot: Shot;
    screenLabel: string;
    caption?: string;
};

export function SuiteHero({ context, title, accent, description, primary, secondary, shot, screenLabel, caption }: HeroProps) {
    return (
        <section id="overview" className="suite-hero">
            <div className="site-container site-gutters">
                {context}
                <h1>{title} <em>{accent}</em></h1>
                <div className="suite-hero-summary">
                    <p>{description}</p>
                    <div className="flex flex-wrap gap-2">
                        <Button asChild className="suite-action"><Link href={primary.href}>{primary.label}<ArrowUpRight /></Link></Button>
                        <Button asChild variant="outline" className="suite-action"><Link href={secondary.href}>{secondary.label}</Link></Button>
                    </div>
                </div>
                <SuiteScreen shot={shot} label={screenLabel} caption={caption} priority />
            </div>
        </section>
    );
}
