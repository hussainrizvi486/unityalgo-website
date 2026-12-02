import { Header } from '@/components/layouts/header';
import { Footer } from '@/components/layouts/footer';

import { HeroSection } from '@/components/website/hero-section';
import { AlgoSuiteModules } from '@/components/website/algosuite-modules';
import { AlgoSuiteStart } from '@/components/website/algosuite-start';
import { AlgoSuiteWhy } from '@/components/website/algosuite-why';
import { AlgoSuiteCta } from '@/components/website/algosuite-cta';
import { Contact } from '@/components/website/contact-section';

import { Toaster } from 'react-hot-toast';

export const dynamic = 'force-dynamic';

export default function Index() {
    return (
        <div className="min-h-screen">
            <Header />
            <main>
                <HeroSection />
                <AlgoSuiteStart />
                <AlgoSuiteModules />
                <AlgoSuiteWhy />
                <AlgoSuiteCta />
                <Contact />
            </main>
            <Footer />
            <Toaster />
        </div>
    );
}
