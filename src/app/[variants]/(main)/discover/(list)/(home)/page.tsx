import { Metadata } from 'next';
import { Suspense } from 'react';

import { BRANDING_NAME } from '@/const/branding';
import { translation } from '@/server/translation';
import { DynamicLayoutProps } from '@/types/next';
import { RouteVariants } from '@/utils/server/routeVariants';

import DiscoverContent from './features/DiscoverContent';

export const generateMetadata = async (props: DynamicLayoutProps): Promise<Metadata> => {
  const locale = await RouteVariants.getLocale(props);
  const { t } = await translation('metadata', locale);
  
  return {
    title: `Discover Agents · ${BRANDING_NAME}`,
    description: 'Find specialized AI agents for Nigerian tasks like visa help, exams, jobs, travel, and more.',
  };
};

const DiscoverPage = async (props: DynamicLayoutProps) => {
  return (
    <Suspense>
      <DiscoverContent />
    </Suspense>
  );
};

export default DiscoverPage;
