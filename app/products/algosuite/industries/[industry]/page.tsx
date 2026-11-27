import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header, Footer } from '@/components/layouts';
import { Button } from '@/components/ui/button';
import { SuiteHero, SuiteScreen } from '@/components/website/algosuite-showcase';
import { SuiteScreenGallery, type GalleryScreen } from '@/components/website/algosuite-screen-gallery';
import { algoSuitePath, industries, industryPath } from '@/lib/algosuite-industries';
import { generateBreadcrumbJsonLd, generatePageMetadata } from '@/lib/metadata';
import { industryContent } from '../content';

type PageProps = { params: Promise<{ industry: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
    return industries.map(({ slug }) => ({ industry: slug }));
}

function getIndustry(slug: string) {
    return industries.find((industry) => industry.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps) {
    const { slug, name } = getIndustry((await params).industry);
    const content = industryContent[slug];
    return generatePageMetadata({
        title: `${content.title} | AlgoSuite`,
        description: content.description,
        keywords: ['AlgoSuite', `${name} ERP`, ...content.modules.map((module) => module.name)],
        path: industryPath(slug),
    });
}

const sections = [
    ['modules', 'Modules'], ['workflow', 'Example workflow'], ['reporting', 'Reporting'],
    ['implementation', 'Implementation'], ['questions', 'FAQs'],
];

const tillScreens: GalleryScreen[] = [
    { shot: 'openShift', label: 'Open shift', caption: 'Enter the opening cash float for the selected POS profile before taking the first sale.' },
    { shot: 'lineDiscount', label: 'Line discount', caption: 'Change the quantity or apply a flat or percentage discount to one item, then check its total before saving.' },
    { shot: 'returnItems', label: 'Return items', caption: 'Choose the quantities to refund against the original invoice, or select the entire sale.' },
    { shot: 'closeShift', label: 'Close shift', caption: 'Count the drawer, compare it with expected cash and review any difference before closing the shift.' },
];

const retailScreens: GalleryScreen[] = [
    { shot: 'insights', label: 'Store insights', caption: 'Start with daily POS sales, refunds and payment methods, then look at the items contributing to the total.' },
    { shot: 'salesReport', label: 'Sales insight', caption: 'Compare returns, discounts, average ticket and item-group sales over a selected date range.' },
    { shot: 'busyHours', label: 'Busy hours', caption: 'Use the weekday and hour grid to see when transactions cluster before planning the next shift.' },
    { shot: 'itemSales', label: 'Item-wise sales', caption: 'Review units sold, average selling rate and share of sales for each product in the reporting period.' },
    { shot: 'salesOrders', label: 'Sales orders', caption: 'Follow a customer order from its delivery date to the quantities delivered and the amount billed.' },
    { shot: 'itemList', label: 'Item catalogue', caption: 'Look up an item by name, group or variant and check the unit used for stock and sales.' },
    { shot: 'retailKpis', label: 'POS KPIs', caption: 'Compare the selected period with the preceding one, then review sales, refunds and discounts by cashier.' },
    { shot: 'busyDays', label: 'Busy days', caption: 'Compare the busiest weekdays by invoice count and value when planning staff coverage for a store or restaurant.' },
    { shot: 'stockCover', label: 'Stock cover', caption: 'Read days of cover alongside units sold in the period. Review fast sellers with less than three days of cover before reordering.' },
    { shot: 'warehouseStock', label: 'Stock by warehouse', caption: 'Check current balances across warehouses before buying more stock. This view is a snapshot independent of the sales date filter.' },
    { shot: 'tableSales', label: 'Sales by table', caption: 'Review table-linked invoices for the selected period. This example shows how the report appears when no tables have recorded sales.' },
    { shot: 'retailPurchasing', label: 'Purchasing', caption: 'Compare quantity bought, purchase invoices, supplier count and average rate to see which items account for the most spending.' },
    { shot: 'offlineQueue', label: 'Offline sales', caption: 'Check sales and returns recorded on this till while disconnected. Use Sync now after reconnecting and review entries that need attention.' },
];

export default async function IndustryPage({ params }: PageProps) {
    const { slug, name } = getIndustry((await params).industry);
    const content = industryContent[slug];
    const breadcrumbs = [
        { name: 'Home', path: '/' },
        { name: 'AlgoSuite', path: algoSuitePath },
        { name, path: industryPath(slug) },
    ];
    return (
        <>
            <div className="suite-marketing">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbJsonLd(breadcrumbs)) }} />
                <Header />
                <main>
                    <SuiteHero
                        title={content.hero[0]}
                        accent={content.hero[1]}
                        description={content.introduction}
                        primary={{ href: '#modules', label: 'Explore modules' }}
                        secondary={{ href: '/#contact', label: 'Talk to UnityAlgo' }}
                        shot={content.shot}
                        screenLabel={content.screenLabel}
                        caption={content.caption}
                    />
                    <nav aria-label="Page sections" className="suite-section-nav">
                        <div className="site-container site-gutters">
                            {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
                        </div>
                    </nav>
                    <section id="modules" className="site-section">
                        <div className="site-container">
                            <h2 className="suite-heading">ERP modules for {name.toLowerCase()}</h2>
                            <div className="suite-grid">
                                {content.modules.map((module) => (
                                    <article key={module.name}>
                                        <h3>{module.name}</h3>
                                        <p>{module.detail}</p>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>
                    <section id="workflow" className="site-section border-y border-border bg-muted">
                        <div className="site-container grid gap-5 lg:grid-cols-[0.8fr_1fr] lg:gap-12">
                            <div>
                                <p className="suite-kicker mb-3">Example workflow</p>
                                <h2 className="suite-heading">{content.workflow.title}</h2>
                                {slug === 'retail' && (
                                    <div className="mt-5">
                                        <SuiteScreenGallery label="POS shift walkthrough" screens={tillScreens} />
                                    </div>
                                )}
                            </div>
                            <ol className="divide-y divide-border border-y border-border">
                                {content.workflow.steps.map((step, index) => (
                                    <li key={step} className="flex gap-4 py-4 leading-relaxed">
                                        <span aria-hidden="true" className="font-mono text-logo-primary">{String(index + 1).padStart(2, '0')}</span>
                                        <span>{step}</span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </section>
                    <section id="reporting" className="site-section">
                        <div className="site-container">
                            <p className="suite-kicker mb-3">Reporting</p>
                            <h2 className="suite-heading">{content.reportingTitle}</h2>
                            <div className="my-6 grid gap-5 md:grid-cols-3 md:gap-8">
                                {content.reports.map((report) => (
                                    <article key={report.name} className="border-t border-border pt-4">
                                        <h3 className="text-xl tracking-tight">{report.name}</h3>
                                        <p className="mt-2 leading-relaxed text-muted-foreground">{report.detail}</p>
                                    </article>
                                ))}
                            </div>
                            {slug === 'retail' && (
                                <div>
                                    <h3 className="mb-4 text-2xl tracking-tight">Explore the retail and restaurant POS screens</h3>
                                    <SuiteScreenGallery label="Retail and restaurant POS screens" screens={retailScreens} />
                                </div>
                            )}
                            {slug === 'distribution-and-wholesale' && (
                                <SuiteScreen shot="salesWorkspace" label="Selling workspace" caption="Review order trends, then open Sales Order or Sales Analytics to investigate the underlying trade activity." />
                            )}
                        </div>
                    </section>
                    <section id="implementation" className="site-section border-y border-border bg-card">
                        <div className="site-container grid gap-5 md:grid-cols-2 md:gap-10">
                            <h2 className="suite-heading">Planning your {name.toLowerCase()} ERP rollout</h2>
                            <div>
                                <p className="leading-relaxed text-muted-foreground">{content.setup}</p>
                                <Button asChild className="suite-action mt-4"><Link href="/#contact">Discuss your implementation</Link></Button>
                            </div>
                        </div>
                    </section>
                    <section id="questions" className="site-section">
                        <div className="site-container grid gap-6 md:grid-cols-[0.75fr_1.25fr] md:gap-12">
                            <h2 className="suite-heading">{name} ERP questions</h2>
                            <div className="border-b border-border">
                                {content.questions.map(({ question, answer }) => (
                                    <details key={question} className="suite-question">
                                        <summary>{question}</summary><p>{answer}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </section>
                    <nav aria-label="Related industries" className="border-t border-border">
                        <div className="site-container site-gutters flex flex-wrap items-center gap-x-5 gap-y-3 py-5 text-sm">
                            <span className="font-semibold">Explore other industries</span>
                            {industries.filter((industry) => industry.slug !== slug).map((industry) => (
                                <Link key={industry.slug} href={industryPath(industry.slug)} className="text-muted-foreground hover:text-logo-primary hover:underline">{industry.name}</Link>
                            ))}
                        </div>
                    </nav>
                </main>
            </div>
            <Footer />
        </>
    );
}
