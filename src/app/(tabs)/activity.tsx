import { EmptyState } from '@/components/EmptyState';
import { TabScreen, TopNav } from '@/components/Screen';
import { Button } from '@/ds';

/** Customer • Empty State Activity (Figma 266:12112). Bookings arrive with the booking flow. */
export default function Activity() {
  return (
    <TabScreen>
      <TopNav title="Activity / Appointment" right={<Button variant="text" text="History" />} />
      <EmptyState art="empty/activity" title="No Activity at the Moment" message="When you use our services, you’ll see them here" />
    </TabScreen>
  );
}
