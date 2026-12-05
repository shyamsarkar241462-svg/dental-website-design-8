import type { Metadata } from 'next';
import { AddOnMenuSection } from '@/components/AddOnMenuSection';
import { ComparisonMatrixSection } from '@/components/ComparisonMatrixSection';
import { FaqSection } from '@/components/FaqSection';
import { PackageReviewsSection } from '@/components/PackageReviewsSection';
import { PackagesShowcase } from '@/components/PackagesShowcase';
import { QuickSlotLockSection } from '@/components/QuickSlotLockSection';
import { TransparencyBanner } from '@/components/TransparencyBanner';
import { FAQSchema, PhysicianSchema, ReviewSchema } from '@/components/seo/SchemaMarkup';
import { siteConfig } from '@/config/site';
import { constructMetadata } from '@/lib/seo';

export const metadata: Metadata = constructMetadata({
  canonicalPath: '/',
});

export default function HomePage() {
  return (
    <>
      <FAQSchema faqs={siteConfig.faqs} />
      <PhysicianSchema />
      <ReviewSchema />
      <PackagesShowcase />
      <div className="below-fold">
        <AddOnMenuSection />
      </div>
      <div className="below-fold">
        <ComparisonMatrixSection />
      </div>
      <div className="below-fold">
        <TransparencyBanner />
      </div>
      <div className="below-fold">
        <PackageReviewsSection />
      </div>
      <FaqSection />
      <div className="below-fold">
        <QuickSlotLockSection />
      </div>
    </>
  );
}
