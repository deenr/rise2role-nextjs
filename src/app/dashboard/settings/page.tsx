import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProfileSection } from './profile/profile-section';
import { ShareSection } from './share/share-section';

export default async function DashboardSettingsPage({ searchParams: searchParamsPromise }: { searchParams: Promise<{ tab: 'profile' | 'share' }> }) {
  const params = await searchParamsPromise;
  const defaultTab = params.tab ?? 'profile';

  return (
    <div className="px-4 pb-12 md:px-8">
      <h3 className="text-lg font-semibold text-foreground">Settings</h3>
      <Tabs defaultValue={defaultTab} className="mt-5">
        <TabsList className="flex w-fit flex-row justify-start">
          <TabsTrigger value="profile">My profile</TabsTrigger>
          <TabsTrigger value="share">Share</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
          <ProfileSection />
        </TabsContent>
        <TabsContent value="share">
          <ShareSection />
        </TabsContent>
      </Tabs>
    </div>
  );
}
