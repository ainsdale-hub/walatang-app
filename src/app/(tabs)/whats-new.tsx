import { EmptyState } from '@/components/EmptyState';
import { NavIconButton, TabScreen, TopNav } from '@/components/Screen';

/** What’s New • Empty State (Figma 266:12041 / 212:63269). */
export default function WhatsNew() {
  return (
    <TabScreen>
      <TopNav title="What’s New / Inbox" right={<NavIconButton icon="more" variant={{ variant: 'verticalCircle' }} label="More options" />} />
      <EmptyState art="empty/whats-new" title="Nothing new at the Moment" message="When you use our services, you’ll see them here" />
    </TabScreen>
  );
}
