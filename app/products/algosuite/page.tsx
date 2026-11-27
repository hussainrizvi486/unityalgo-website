import { Header, Footer } from '@/components/layouts';
import { generateBreadcrumbJsonLd, generatePageMetadata } from '@/lib/metadata';
import { MainContent } from './client';
import { AlgoSuiteIndustries } from '@/components/website/algosuite-industries';

const breadcrumbs = generateBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'AlgoSuite', path: '/products/algosuite' },
]);

export const metadata = generatePageMetadata({
    title: 'AlgoSuite ERP Software | Sales, Inventory and Accounting',
    description:
        'Explore AlgoSuite ERP by UnityAlgo. See how sales, inventory and accounting connect across retail, logistics, manufacturing, wholesale distribution and financial services.',
    keywords: [
        'AlgoSuite',
        'ERP Software',
        'Business Management Platform',
        'Enterprise Resource Planning',
        'UnityAlgo Products',
    ],
    path: '/products/algosuite',
});

const Page = () => {
    return (
        <div className="bg-background text-foreground min-h-screen overflow-hidden">
            <script
                id="algosuite-breadcrumbs"
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
            />
            <div className="suite-marketing">
                <Header />
                <MainContent><AlgoSuiteIndustries /></MainContent>
            </div>
            <Footer />
        </div>
    );
};

export default Page;
