import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SuiteScreen } from '@/components/website/algosuite-showcase';
import type { Shot } from '@/lib/algosuite-screenshots';

export type GalleryScreen = { shot: Shot; label: string; caption: string };

export function SuiteScreenGallery({ label, screens }: { label: string; screens: GalleryScreen[] }) {
    return (
        <Tabs defaultValue={screens[0].shot} className="min-w-0 gap-4">
            <TabsList aria-label={label} className="h-auto w-full flex-wrap justify-start gap-1 rounded-xl border border-border bg-card p-1">
                {screens.map(({ shot, label }) => (
                    <TabsTrigger key={shot} value={shot} className="min-h-10 flex-none rounded-lg px-3 data-[state=active]:text-logo-primary">{label}</TabsTrigger>
                ))}
            </TabsList>
            {screens.map((screen) => (
                <TabsContent key={screen.shot} value={screen.shot}>
                    <SuiteScreen {...screen} />
                </TabsContent>
            ))}
        </Tabs>
    );
}
