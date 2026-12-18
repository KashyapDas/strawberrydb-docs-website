import { HeroSection } from '../components/home/HeroSection';
import { ProxyArchitecture } from '../components/home/ProxyArchitecture';
import { FeatureBento } from '../components/home/FeatureBento';
import { QuickStartStrip } from '../components/home/QuickStartStrip';
import { OpenSourceBanner } from '../components/common/OpenSourceBanner';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ProxyArchitecture />
      <FeatureBento />
      <QuickStartStrip />
      <OpenSourceBanner />
    </>
  );
}
